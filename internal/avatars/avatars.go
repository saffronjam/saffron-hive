// Package avatars serves and accepts per-user avatar images. Files live on the
// filesystem under a configurable data directory; the users table stores the
// filename only (a UUID plus image extension). This keeps GraphQL focused on
// structured data and lets browsers cache images via standard HTTP semantics.
package avatars

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/audit"
	"github.com/saffronjam/saffron-hive/internal/auth"
	"github.com/saffronjam/saffron-hive/internal/logging"
)

var logger = logging.Named("avatars")

// MaxUploadBytes caps a single upload at 10 MiB. Covers phone-camera shots
// without forcing the user to resize, while still protecting the server from
// accidental large uploads.
const MaxUploadBytes = 10 << 20

// allowedMIMEs are the image types we accept. Detected via http.DetectContentType
// on the actual file bytes, not the client-provided Content-Type header.
var allowedMIMEs = map[string]string{
	"image/jpeg": ".jpg",
	"image/png":  ".png",
	"image/webp": ".webp",
}

// ProfileWriter is the store surface needed to persist the new filename, clear
// it, and look up the previous one. *store.DB satisfies it structurally.
type ProfileWriter interface {
	SetUserAvatar(ctx context.Context, id, path string) error
	GetUserAvatarPath(ctx context.Context, id string) (*string, error)
	ClearUserAvatar(ctx context.Context, id string) error
}

// NewUploadHandler returns the /api/avatars handler. It expects to be wrapped
// in auth.RequireUser so the current user can be read from the request
// context. POST uploads a new avatar; DELETE clears the current user's avatar
// (removes the file from disk and nulls the column).
type AuditRecorder interface {
	BeginAudit(context.Context, string, string) (context.Context, error)
	FinishAudit(context.Context, string) error
}

func NewUploadHandler(dir string, writer ProfileWriter, recorder AuditRecorder) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if recorder != nil && audit.FromContext(r.Context()).OperationID == "" && (r.Method == http.MethodPost || r.Method == http.MethodDelete) {
			p, ok := auth.PrincipalFromContext(r.Context())
			if !ok || p.Guest {
				http.Error(w, "authentication required", http.StatusUnauthorized)
				return
			}
			origin := audit.Origin{ActorID: p.ID, ActorName: p.Name, Source: "human"}
			field := "setAvatar"
			if r.Method == http.MethodDelete {
				field = "clearAvatar"
			}
			ctx, err := recorder.BeginAudit(audit.WithOrigin(r.Context(), origin), field, "{}")
			if err != nil {
				http.Error(w, "audit recording unavailable", http.StatusServiceUnavailable)
				return
			}
			r = r.WithContext(ctx)
			tracked := &auditResponseWriter{ResponseWriter: w, status: 200}
			w = tracked
			defer func() {
				status := "succeeded"
				if tracked.status >= 400 {
					status = "failed"
				}
				if err := recorder.FinishAudit(context.WithoutCancel(ctx), status); err != nil {
					logger.Error("Avatar audit failed", "error", err)
				}
			}()
		}

		if r.Method == http.MethodDelete {
			handleDelete(w, r, dir, writer)
			return
		}
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		cu, ok := auth.PrincipalFromContext(r.Context())
		if !ok {
			http.Error(w, "authentication required", http.StatusUnauthorized)
			return
		}

		r.Body = http.MaxBytesReader(w, r.Body, MaxUploadBytes+1<<20)
		if err := r.ParseMultipartForm(MaxUploadBytes); err != nil {
			http.Error(w, "file too large (max 10 MB) or invalid multipart form", http.StatusBadRequest)
			return
		}
		defer func() { _ = r.MultipartForm.RemoveAll() }()
		file, header, err := r.FormFile("file")
		if err != nil {
			http.Error(w, "missing file field", http.StatusBadRequest)
			return
		}
		defer func() { _ = file.Close() }()
		if header.Size > MaxUploadBytes {
			http.Error(w, "file too large (max 10 MB)", http.StatusBadRequest)
			return
		}

		head := make([]byte, 512)
		n, err := io.ReadFull(file, head)
		if err != nil && !errors.Is(err, io.ErrUnexpectedEOF) && !errors.Is(err, io.EOF) {
			http.Error(w, "failed to read upload", http.StatusBadRequest)
			return
		}
		head = head[:n]
		mime := http.DetectContentType(head)
		ext, okExt := allowedMIMEs[mime]
		if !okExt {
			http.Error(w, "unsupported image type (use JPEG, PNG or WebP)", http.StatusUnsupportedMediaType)
			return
		}

		if err := os.MkdirAll(dir, 0o755); err != nil {
			logger.Error("mkdir avatars dir failed", "dir", dir, "error", err)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}

		filename := uuid.New().String() + ext
		fullPath := filepath.Join(dir, filename)
		tmpPath := fullPath + ".tmp"

		out, err := os.OpenFile(tmpPath, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0o644)
		if err != nil {
			logger.Error("create avatar tempfile failed", "path", tmpPath, "error", err)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}
		if _, err := out.Write(head); err != nil {
			_ = out.Close()
			_ = os.Remove(tmpPath)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}
		if _, err := io.Copy(out, file); err != nil {
			_ = out.Close()
			_ = os.Remove(tmpPath)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}
		if err := out.Close(); err != nil {
			_ = os.Remove(tmpPath)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}
		if err := os.Rename(tmpPath, fullPath); err != nil {
			_ = os.Remove(tmpPath)
			logger.Error("rename avatar file failed", "src", tmpPath, "dst", fullPath, "error", err)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}

		prev, _ := writer.GetUserAvatarPath(r.Context(), cu.ID)

		if err := writer.SetUserAvatar(r.Context(), cu.ID, filename); err != nil {
			_ = os.Remove(fullPath)
			logger.Error("persist avatar path failed", "user_id", cu.ID, "error", err)
			http.Error(w, "server error", http.StatusInternalServerError)
			return
		}

		if prev != nil && *prev != "" && *prev != filename {
			oldPath := filepath.Join(dir, *prev)
			if rmErr := os.Remove(oldPath); rmErr != nil && !errors.Is(rmErr, os.ErrNotExist) {
				logger.Warn("failed to remove prior avatar", "path", oldPath, "error", rmErr)
			}
		}

		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]string{"avatarPath": filename})
	})
}

func handleDelete(w http.ResponseWriter, r *http.Request, dir string, writer ProfileWriter) {
	cu, ok := auth.PrincipalFromContext(r.Context())
	if !ok {
		http.Error(w, "authentication required", http.StatusUnauthorized)
		return
	}
	prev, _ := writer.GetUserAvatarPath(r.Context(), cu.ID)
	if err := writer.ClearUserAvatar(r.Context(), cu.ID); err != nil {
		logger.Error("clear avatar failed", "user_id", cu.ID, "error", err)
		http.Error(w, "server error", http.StatusInternalServerError)
		return
	}
	if prev != nil && *prev != "" {
		oldPath := filepath.Join(dir, *prev)
		if rmErr := os.Remove(oldPath); rmErr != nil && !errors.Is(rmErr, os.ErrNotExist) {
			logger.Warn("failed to remove avatar file on clear", "path", oldPath, "error", rmErr)
		}
	}
	w.WriteHeader(http.StatusNoContent)
}

// NewServeHandler returns the GET /avatars/{filename} handler. Unauthenticated
// (filenames are unguessable UUIDs and the content is not sensitive), with
// directory traversal guarded by rejecting any segment containing a path
// separator or dot-dot reference.
func NewServeHandler(dir string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		name := strings.TrimPrefix(r.URL.Path, "/avatars/")
		if name == "" || strings.ContainsAny(name, "/\\") || strings.Contains(name, "..") {
			http.NotFound(w, r)
			return
		}
		full := filepath.Join(dir, name)
		f, err := os.Stat(full)
		if err != nil || f.IsDir() {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Cache-Control", "private, max-age=300")
		http.ServeFile(w, r, full)
	})
}

// Dir returns the avatars subdirectory under the application data directory.
// Centralised so callers in internal/server and the graph resolver stay in sync on
// the location of uploaded files.
func Dir(dataDir string) string {
	return filepath.Join(dataDir, "avatars")
}

type auditResponseWriter struct {
	http.ResponseWriter
	status int
}

func (w *auditResponseWriter) WriteHeader(status int) {
	w.status = status
	w.ResponseWriter.WriteHeader(status)
}

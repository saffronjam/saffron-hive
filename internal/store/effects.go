package store

import (
	"context"
	"encoding/json"
	"fmt"
	"github.com/saffronjam/saffron-hive/internal/lightfield"

	"github.com/saffronjam/saffron-hive/internal/effect"
	"github.com/saffronjam/saffron-hive/internal/store/sqlite"
)

// CreateEffect inserts a new effect (and its initial tracks + clips, if any)
// atomically and returns the resulting row.
func (s *DB) CreateEffect(ctx context.Context, params CreateEffectParams) (Effect, error) {
	var result Effect
	err := s.atomic(ctx, func(tx *DB) error {
		q := tx.q
		if err := q.CreateEffect(ctx, sqlite.CreateEffectParams{
			ID:         params.ID,
			Name:       params.Name,
			Icon:       params.Icon,
			Kind:       string(params.Kind),
			NativeName: params.NativeName,
			Loop:       boolToInt64(params.Loop),
			DurationMs: int64(params.DurationMs),
			CreatedBy:  params.CreatedBy,
		}); err != nil {
			return fmt.Errorf("insert effect: %w", err)
		}
		if params.Kind == effect.KindPattern || params.Pattern != nil {
			if err := writePattern(ctx, q, params.ID, params.Pattern); err != nil {
				return err
			}
		}
		for _, tr := range params.Tracks {
			if err := q.CreateEffectTrack(ctx, sqlite.CreateEffectTrackParams{
				ID:         tr.ID,
				EffectID:   params.ID,
				TrackIndex: int64(tr.Index),
				Name:       tr.Name,
			}); err != nil {
				return fmt.Errorf("insert effect track: %w", err)
			}
			for _, cl := range tr.Clips {
				if err := q.CreateEffectClip(ctx, sqlite.CreateEffectClipParams{
					ID:              cl.ID,
					TrackID:         tr.ID,
					StartMs:         int64(cl.StartMs),
					TransitionMinMs: int64(cl.TransitionMinMs),
					TransitionMaxMs: int64(cl.TransitionMaxMs),
					Kind:            string(cl.Kind),
					Config:          cl.ConfigJSON,
				}); err != nil {
					return fmt.Errorf("insert effect clip: %w", err)
				}
			}
		}
		var readErr error
		result, readErr = tx.GetEffect(ctx, params.ID)
		return readErr
	})
	if err != nil {
		return Effect{}, fmt.Errorf("create effect: %w", err)
	}
	return result, nil
}

// GetEffect retrieves an effect by its ID, including its ordered track + clip
// list.
func (s *DB) GetEffect(ctx context.Context, id string) (Effect, error) {
	row, err := s.q.GetEffect(ctx, id)
	if err != nil {
		return Effect{}, fmt.Errorf("get effect: %w", err)
	}
	tracks, err := s.listEffectTracks(ctx, id)
	if err != nil {
		return Effect{}, err
	}
	var pattern *lightfield.Pattern
	if row.Kind == "pattern" {
		pattern, err = readPattern(ctx, s.q, id)
		if err != nil {
			return Effect{}, err
		}
	}
	return Effect{
		Pattern:    pattern,
		ID:         row.ID,
		Revision:   row.Revision,
		Name:       row.Name,
		Icon:       row.Icon,
		Kind:       effect.Kind(row.Kind),
		NativeName: row.NativeName,
		Loop:       row.Loop != 0,
		DurationMs: int(row.DurationMs),
		CreatedAt:  row.CreatedAt,
		UpdatedAt:  row.UpdatedAt,
		CreatedBy:  userRefFromPtrs(row.CreatorID, row.CreatorUsername, row.CreatorName),
		Tracks:     tracks,
	}, nil
}

// ListEffects returns all effects with their ordered track + clip lists.
func (s *DB) ListEffects(ctx context.Context) ([]Effect, error) {
	rows, err := s.q.ListEffects(ctx)
	if err != nil {
		return nil, fmt.Errorf("list effects: %w", err)
	}
	if len(rows) == 0 {
		return nil, nil
	}
	out := make([]Effect, 0, len(rows))
	for _, r := range rows {
		tracks, err := s.listEffectTracks(ctx, r.ID)
		if err != nil {
			return nil, err
		}
		var pattern *lightfield.Pattern
		if r.Kind == "pattern" {
			pattern, err = readPattern(ctx, s.q, r.ID)
			if err != nil {
				return nil, err
			}
		}
		out = append(out, Effect{Pattern: pattern,
			ID:         r.ID,
			Revision:   r.Revision,
			Name:       r.Name,
			Icon:       r.Icon,
			Kind:       effect.Kind(r.Kind),
			NativeName: r.NativeName,
			Loop:       r.Loop != 0,
			DurationMs: int(r.DurationMs),
			CreatedAt:  r.CreatedAt,
			UpdatedAt:  r.UpdatedAt,
			CreatedBy:  userRefFromPtrs(r.CreatorID, r.CreatorUsername, r.CreatorName),
			Tracks:     tracks,
		})
	}
	return out, nil
}

// UpdateEffect commits metadata and supplied tracks against a persisted revision.
func (s *DB) UpdateEffect(ctx context.Context, id string, params UpdateEffectParams) (result Effect, err error) {
	err = s.atomic(ctx, func(s *DB) error {
		changed, err := s.q.ClaimEffectRevision(ctx, sqlite.ClaimEffectRevisionParams{ID: id, ExpectedRevision: params.ExpectedRevision})
		if err != nil {
			return err
		}
		if changed != 1 {
			return ErrRevisionConflict
		}
		var writeErr error
		result, writeErr = func() (Effect, error) {
			clearIcon := params.SetIcon && params.Icon == nil
			clearNativeName := params.SetNativeName && params.NativeName == nil

			args := sqlite.UpdateEffectParams{
				Name: params.Name,
				ID:   id,
			}
			if params.SetIcon && params.Icon != nil {
				args.Icon = params.Icon
			}
			if params.Kind != nil {
				k := string(*params.Kind)
				args.Kind = &k
			}
			if params.SetNativeName && params.NativeName != nil {
				args.NativeName = params.NativeName
			}
			if params.Loop != nil {
				v := boolToInt64(*params.Loop)
				args.Loop = &v
			}
			if params.DurationMs != nil {
				v := int64(*params.DurationMs)
				args.DurationMs = &v
			}
			if err := s.q.UpdateEffect(ctx, args); err != nil {
				return Effect{}, fmt.Errorf("update effect: %w", err)
			}
			if clearIcon {
				if err := s.q.ClearEffectIcon(ctx, id); err != nil {
					return Effect{}, fmt.Errorf("clear effect icon: %w", err)
				}
			}
			if clearNativeName {
				if err := s.q.ClearEffectNativeName(ctx, id); err != nil {
					return Effect{}, fmt.Errorf("clear effect native_name: %w", err)
				}
			}
			if params.Pattern != nil {
				if err := writePattern(ctx, s.q, id, params.Pattern); err != nil {
					return Effect{}, err
				}
			}
			if params.Tracks != nil {
				if err := s.saveEffectTracks(ctx, id, *params.Tracks); err != nil {
					return Effect{}, err
				}
			}

			return s.GetEffect(ctx, id)

		}()
		return writeErr
	})
	return result, err
}

// DeleteEffect deletes an effect by its ID. Cascading deletes remove the
// associated tracks + clips and any active_effects rows pointing at the effect.
func (s *DB) DeleteEffect(ctx context.Context, id string) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := checkPatternDelete(ctx, s.q, id); err != nil {
			return err
		}
		if err := s.q.DeleteEffect(ctx, id); err != nil {
			return fmt.Errorf("delete effect: %w", err)
		}
		return nil
	})
}

// BatchDeleteEffects deletes the effects with the given IDs and returns the
// number of rows deleted.
func (s *DB) BatchDeleteEffects(ctx context.Context, ids []string) (int64, error) {
	return writeTx(s, ctx, func(s *DB) (int64, error) {
		if len(ids) == 0 {
			return 0, nil
		}
		js, err := marshalStringArray(ids)
		if err != nil {
			return 0, fmt.Errorf("batch delete effects: %w", err)
		}
		for _, id := range ids {
			if err := checkPatternDelete(ctx, s.q, id); err != nil {
				return 0, err
			}
		}
		n, err := s.q.BatchDeleteEffects(ctx, js)
		if err != nil {
			return 0, fmt.Errorf("batch delete effects: %w", err)
		}
		return n, nil
	})
}

// saveEffectTracks atomically replaces the timeline of an effect with the
// given track and clip set while retaining matching track identities.
func (s *DB) saveEffectTracks(ctx context.Context, effectID string, tracks []EffectTrackInput) error {
	ids := make([]string, len(tracks))
	seenIDs := make(map[string]struct{}, len(tracks))
	for i, track := range tracks {
		if _, exists := seenIDs[track.ID]; exists {
			return fmt.Errorf("save effect tracks: duplicate track ID %q", track.ID)
		}
		seenIDs[track.ID] = struct{}{}
		ids[i] = track.ID
	}
	idsJSON, err := marshalStringArray(ids)
	if err != nil {
		return fmt.Errorf("save effect tracks: %w", err)
	}
	return s.execTx(ctx, func(q *sqlite.Queries) error {
		if err := q.ParkEffectTrackIndexes(ctx, effectID); err != nil {
			return fmt.Errorf("park effect track indexes: %w", err)
		}
		if err := q.DeleteEffectTracksExcept(ctx, sqlite.DeleteEffectTracksExceptParams{
			EffectID: effectID,
			IdsJson:  idsJSON,
		}); err != nil {
			return fmt.Errorf("delete removed effect tracks: %w", err)
		}
		for _, tr := range tracks {
			params := sqlite.UpdateEffectTrackParams{
				ID:         tr.ID,
				EffectID:   effectID,
				TrackIndex: int64(tr.Index),
				Name:       tr.Name,
			}
			updated, err := q.UpdateEffectTrack(ctx, params)
			if err != nil {
				return fmt.Errorf("update effect track: %w", err)
			}
			if updated == 0 {
				if err := q.CreateEffectTrack(ctx, sqlite.CreateEffectTrackParams{
					ID: tr.ID, EffectID: effectID, TrackIndex: int64(tr.Index), Name: tr.Name,
				}); err != nil {
					return fmt.Errorf("create effect track: %w", err)
				}
			} else if err := q.DeleteEffectClipsByTrack(ctx, tr.ID); err != nil {
				return fmt.Errorf("delete effect track clips: %w", err)
			}
			for _, cl := range tr.Clips {
				if err := q.CreateEffectClip(ctx, sqlite.CreateEffectClipParams{
					ID:              cl.ID,
					TrackID:         tr.ID,
					StartMs:         int64(cl.StartMs),
					TransitionMinMs: int64(cl.TransitionMinMs),
					TransitionMaxMs: int64(cl.TransitionMaxMs),
					Kind:            string(cl.Kind),
					Config:          cl.ConfigJSON,
				}); err != nil {
					return fmt.Errorf("create effect clip: %w", err)
				}
			}
		}
		return nil
	})
}

// LoadEffect retrieves an effect by ID and returns it as a domain effect.Effect
// with each clip's ClipConfig parsed from its on-disk JSON. The runner uses
// this to fetch a ready-to-walk effect without depending on the
// persistence-layer Effect / EffectClip shapes.
func (s *DB) LoadEffect(ctx context.Context, id string) (effect.Effect, error) {
	row, err := s.GetEffect(ctx, id)
	if err != nil {
		return effect.Effect{}, err
	}
	tracks := make([]effect.Track, 0, len(row.Tracks))
	for _, tr := range row.Tracks {
		clips := make([]effect.Clip, 0, len(tr.Clips))
		for _, cl := range tr.Clips {
			cfg, err := effect.DecodeClipConfig(cl.Kind, []byte(cl.ConfigJSON))
			if err != nil {
				return effect.Effect{}, fmt.Errorf("load effect %q clip %q: %w", id, cl.ID, err)
			}
			clips = append(clips, effect.Clip{
				ID:              cl.ID,
				StartMs:         cl.StartMs,
				TransitionMinMs: cl.TransitionMinMs,
				TransitionMaxMs: cl.TransitionMaxMs,
				Kind:            cl.Kind,
				Config:          cfg,
			})
		}
		tracks = append(tracks, effect.Track{
			ID:    tr.ID,
			Index: tr.Index,
			Name:  tr.Name,
			Clips: clips,
		})
	}
	out := effect.Effect{Pattern: row.Pattern,
		ID:         row.ID,
		Name:       row.Name,
		Kind:       row.Kind,
		Loop:       row.Loop,
		DurationMs: row.DurationMs,
		Tracks:     tracks,
		CreatedAt:  row.CreatedAt,
		UpdatedAt:  row.UpdatedAt,
	}
	if row.Icon != nil {
		out.Icon = *row.Icon
	}
	if row.NativeName != nil {
		out.NativeName = *row.NativeName
	}
	if row.CreatedBy != nil {
		out.CreatedBy = row.CreatedBy.ID
	}
	return out, nil
}

func (s *DB) listEffectTracks(ctx context.Context, effectID string) ([]EffectTrack, error) {
	rows, err := s.q.ListEffectTracks(ctx, effectID)
	if err != nil {
		return nil, fmt.Errorf("list effect tracks: %w", err)
	}
	out := make([]EffectTrack, 0, len(rows))
	for _, r := range rows {
		clips, err := s.listEffectClips(ctx, r.ID)
		if err != nil {
			return nil, err
		}
		out = append(out, EffectTrack{
			ID:       r.ID,
			EffectID: r.EffectID,
			Index:    int(r.TrackIndex),
			Name:     r.Name,
			Clips:    clips,
		})
	}
	return out, nil
}

func (s *DB) listEffectClips(ctx context.Context, trackID string) ([]EffectClip, error) {
	rows, err := s.q.ListEffectClips(ctx, trackID)
	if err != nil {
		return nil, fmt.Errorf("list effect clips: %w", err)
	}
	out := make([]EffectClip, 0, len(rows))
	for _, r := range rows {
		out = append(out, EffectClip{
			ID:              r.ID,
			TrackID:         r.TrackID,
			StartMs:         int(r.StartMs),
			TransitionMinMs: int(r.TransitionMinMs),
			TransitionMaxMs: int(r.TransitionMaxMs),
			Kind:            effect.ClipKind(r.Kind),
			ConfigJSON:      r.Config,
		})
	}
	return out, nil
}

// UpsertActiveEffect marks (target_type, target_id) as currently running an
// effect. An existing row for the target is overwritten so a target can only
// have one effect active at a time.
func (s *DB) UpsertActiveEffect(ctx context.Context, params effect.UpsertActiveEffectParams) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := s.q.UpsertActiveEffect(ctx, sqlite.UpsertActiveEffectParams{
			ID:         params.ID,
			EffectID:   params.EffectID,
			TargetType: params.TargetType,
			TargetID:   params.TargetID,
			StartedAt:  params.StartedAt,
			Volatile:   boolToInt64(params.Volatile),
		}); err != nil {
			return fmt.Errorf("upsert active effect: %w", err)
		}
		return nil
	})
}

// DeleteActiveEffect removes the active-effect row for a target tuple. The
// unique constraint on (target_type, target_id) makes this deterministic;
// callers do not need to know the row's surrogate ID.
func (s *DB) DeleteActiveEffect(ctx context.Context, targetType, targetID string) error {
	return s.atomic(ctx, func(s *DB) error {
		if err := s.q.DeleteActiveEffectByTarget(ctx, sqlite.DeleteActiveEffectByTargetParams{
			TargetType: targetType,
			TargetID:   targetID,
		}); err != nil {
			return fmt.Errorf("delete active effect: %w", err)
		}
		return nil
	})
}

// ListActiveEffects returns every active-effect row.
func (s *DB) ListActiveEffects(ctx context.Context) ([]effect.ActiveEffectRecord, error) {
	rows, err := s.q.ListActiveEffects(ctx)
	if err != nil {
		return nil, fmt.Errorf("list active effects: %w", err)
	}
	out := make([]effect.ActiveEffectRecord, 0, len(rows))
	for _, r := range rows {
		out = append(out, effect.ActiveEffectRecord{
			ID:         r.ID,
			EffectID:   r.EffectID,
			TargetType: r.TargetType,
			TargetID:   r.TargetID,
			StartedAt:  r.StartedAt,
			Volatile:   r.Volatile != 0,
		})
	}
	return out, nil
}

// DeleteVolatileActiveEffects wipes every active-effect row whose volatile
// flag is set. Called at process startup so transient runner state from a
// previous lifetime does not look like still-active effects.
func (s *DB) DeleteVolatileActiveEffects(ctx context.Context) (int64, error) {
	return writeTx(s, ctx, func(s *DB) (int64, error) {
		n, err := s.q.DeleteVolatileActiveEffects(ctx)
		if err != nil {
			return 0, fmt.Errorf("delete volatile active effects: %w", err)
		}
		return n, nil
	})
}

func boolToInt64(b bool) int64 {
	if b {
		return 1
	}
	return 0
}

func encodeLighting[T any](v T) *string {
	data, err := json.Marshal(v)
	if err != nil || string(data) == "null" {
		return nil
	}
	return optionalText(string(data))
}
func decodeLighting[T any](raw *string) *T {
	if raw == nil {
		return nil
	}
	var v T
	if json.Unmarshal([]byte(*raw), &v) != nil {
		return nil
	}
	return &v
}
func decodePath(raw *string) []lightfield.Point {
	if path := decodeLighting[[]lightfield.Point](raw); path != nil {
		return *path
	}
	return nil
}
func writePattern(ctx context.Context, q *sqlite.Queries, id string, p *lightfield.Pattern) error {
	if err := p.Validate(); err != nil {
		return err
	}
	return q.SavePattern(ctx, sqlite.SavePatternParams{ID: id, Pattern: encodeLighting(p)})
}
func readPattern(ctx context.Context, q *sqlite.Queries, id string) (*lightfield.Pattern, error) {
	raw, err := q.GetPattern(ctx, id)
	if err != nil || raw == nil {
		return nil, err
	}
	p := decodeLighting[lightfield.Pattern](raw)
	return p, p.Validate()
}
func checkPatternDelete(ctx context.Context, q *sqlite.Queries, id string) error {
	e, err := q.GetEffect(ctx, id)
	if err != nil || e.Kind != "pattern" {
		return nil
	}
	used, err := q.PatternInUse(ctx, &id)
	if used {
		return fmt.Errorf("Pattern %q is still in use", e.Name)
	}
	return err
}

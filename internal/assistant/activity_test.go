package assistant

import (
	"context"
	"encoding/json"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/saffronjam/saffron-hive/internal/auth"
)

func TestActivityQuestionAndPrivateHandoff(t *testing.T) {
	calls := 0
	service, _, ctx, _ := testService(t, runnerFunc(func(ctx context.Context, inv Invocation) (Result, error) {
		calls++
		if inv.MCPURL != "" || inv.MCPToken != "" || inv.JSONSchema == "" || len(inv.Images) != 0 {
			t.Fatal("planner must be isolated and use a structured response")
		}
		return Result{Structured: json.RawMessage(`{"conditions":[{"field":"contact","values":["false"],"comparison":"EQ"}],"period":"last-week","sources":["device:d"]}`)}, nil
	}))
	question := "Was the door open last week?"
	intent, err := service.PlanActivity(ctx, question)
	if err != nil || len(intent.Conditions) != 1 || intent.Conditions[0].Field != "contact" || intent.Conditions[0].Comparison != "EQ" || intent.Period != "last-week" {
		t.Fatalf("intent %+v: %v", intent, err)
	}
	if chats, err := service.List(ctx); err != nil || len(chats) != 0 {
		t.Fatalf("chat history before import %+v: %v", chats, err)
	}
	id := uuid.NewString()
	link := "/activity?filter=device%3Ad&filter=field%3Acontact"
	answer := "One opening recorded."
	chat, err := service.ImportActivity(ctx, id, question, answer, link)
	if err != nil {
		t.Fatal(err)
	}
	retry, err := service.ImportActivity(ctx, id, question, answer, link)
	if err != nil || chat.ID != retry.ID || len(retry.Messages) != 1 || len(retry.Runs) != 1 || retry.Runs[0].State != Completed || calls != 1 {
		t.Fatalf("handoff should complete exactly once, calls=%d: %v", calls, err)
	}
	card := retry.Messages[0]
	if card.Role != "assistant" || card.Text != answer+"\n\n[View Activity]("+link+")" || card.RunID != retry.Runs[0].ID {
		t.Fatalf("expected just the Activity card, got %+v", retry.Messages)
	}
	if _, err = service.Get(auth.WithPrincipal(ctx, auth.Principal{ID: "other"}), chat.ID); err == nil {
		t.Fatal("another user could open the imported chat")
	}
}

func TestActivityManualFilterOpensWithOnlyCard(t *testing.T) {
	service, _, ctx, _ := testService(t, runnerFunc(func(context.Context, Invocation) (Result, error) {
		t.Fatal("manual import should not invoke the assistant")
		return Result{}, nil
	}))
	link := "/activity?filter=field%3Aon&filter=field%3Abrightness"
	chat, err := service.ImportActivity(ctx, uuid.NewString(), "", "Five matching periods.", link)
	if err != nil {
		t.Fatal(err)
	}
	reopened, err := service.Get(ctx, chat.ID)
	if err != nil {
		t.Fatal(err)
	}
	if len(reopened.Messages) != 1 || reopened.Messages[0].Role != "assistant" || !strings.Contains(reopened.Messages[0].Text, link) {
		t.Fatalf("expected just the Activity card after reopening, got %+v", reopened.Messages)
	}
}

func TestActivityTitleComesFromFollowUp(t *testing.T) {
	service, _, ctx, _ := testService(t, runnerFunc(func(ctx context.Context, inv Invocation) (Result, error) {
		if inv.JSONSchema != "" {
			if !strings.Contains(inv.Prompt, "Contact is open") || !strings.Contains(inv.Prompt, "One opening recorded.") ||
				!strings.Contains(inv.Prompt, "/activity?filter=field%3Acontact") || !strings.Contains(inv.Prompt, "user: Which automation") ||
				strings.Count(inv.Prompt, "\nuser: ") != 1 {
				t.Error("follow-up is missing Activity context or the current question")
			}
			return Result{Structured: json.RawMessage(`{"decision":"allow","bulkDestructive":false,"reply":"","title":"Door automations"}`)}, nil
		}
		return Result{Text: "No automation recorded."}, nil
	}))
	c, err := service.ImportActivity(ctx, uuid.NewString(), "Contact is open", "One opening recorded.", "/activity?filter=field%3Acontact")
	if err != nil {
		t.Fatal(err)
	}
	if c.AutoTitle != "" || c.TitleOverride != "" {
		t.Fatalf("import named the conversation %q", c.AutoTitle)
	}
	if _, err := service.Send(ctx, c.ID, "Which automation ran when the door opened?", nil, uuid.NewString()); err != nil {
		t.Fatal(err)
	}
	eventually(t, func() bool {
		chat, err := service.Get(ctx, c.ID)
		return err == nil && len(chat.Runs) == 2 && chat.Runs[1].State == Completed && chat.AutoTitle == "Door automations"
	})
}

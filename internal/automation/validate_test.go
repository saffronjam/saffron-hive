package automation

import (
	"testing"

	"github.com/saffronjam/saffron-hive/internal/eventbus"
	"github.com/saffronjam/saffron-hive/internal/webhook"
)

func TestValidGraph(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "valid",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed", FilterExpr: "true"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected valid graph, got errors: %v", result.Errors)
	}
}

func TestValidGraphMultipleTriggers(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "multi-trigger",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "t2", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.availability_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorOr}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "t2", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected valid graph, got errors: %v", result.Errors)
	}
}

func TestValidGraphDirectTriggerToAction(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "direct",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected valid graph, got errors: %v", result.Errors)
	}
}

func TestEmptyGraphRequiresTrigger(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "empty",
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatalf("expected empty graph to require a trigger: %v", result.Errors)
	}
}

func TestCycleDetection(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "cyclic",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "op2", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorOr}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "op2"},
			{AutomationID: "auto-1", FromNodeID: "op2", ToNodeID: "op1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected cyclic graph to be invalid")
	}

	foundCycle := false
	for _, err := range result.Errors {
		if err.NodeID == "" && len(err.Message) > 0 {
			foundCycle = true
		}
	}
	if !foundCycle {
		t.Fatal("expected a cycle error in validation result")
	}
}

func TestSelfLoop(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "self-loop",
		Nodes: []Node{
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "op1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected self-loop to be invalid")
	}
}

func TestTriggerWithIncomingEdge(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "bad-trigger",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "t1"},
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected trigger with incoming edge to be invalid")
	}

	found := false
	for _, err := range result.Errors {
		if err.NodeID == "t1" && err.Message == "trigger node must not have incoming edges" {
			found = true
		}
	}
	if !found {
		t.Fatalf("expected specific trigger incoming-edge error, got: %v", result.Errors)
	}
}

func TestActionWithOutgoingEdge(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "bad-action",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
			{ID: "a2", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": false}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
			{AutomationID: "auto-1", FromNodeID: "a1", ToNodeID: "a2"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected action with outgoing edge to be invalid")
	}

	found := false
	for _, err := range result.Errors {
		if err.NodeID == "a1" && err.Message == "action node must not have outgoing edges" {
			found = true
		}
	}
	if !found {
		t.Fatalf("expected specific action outgoing-edge error, got: %v", result.Errors)
	}
}

func TestOperatorWithoutInputIsInvalid(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "floating-op",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("disconnected execution node must be invalid")
	}
}

func TestOperatorWithNoOutgoingProducesWarning(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "dead-end-op",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected operator with no outgoing edges to remain compilable, got: %v", result.Errors)
	}

	found := false
	for _, warning := range result.Warnings {
		if warning.NodeID == "op1" && warning.Message == "operator node has no outgoing edges" {
			found = true
		}
	}
	if !found {
		t.Fatalf("expected operator outgoing-edge warning, got: %v", result.Warnings)
	}
}

func TestEdgeReferencesNonExistentNode(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "bad-edge",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "nonexistent"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected edge referencing non-existent node to be invalid")
	}
}

func TestEdgeReferencesNonExistentSourceNode(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "bad-source-edge",
		Nodes: []Node{
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "nonexistent", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected edge referencing non-existent source node to be invalid")
	}
}

func TestOrphanNodeProducesWarning(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "orphan",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "t2", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.availability_changed"}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected orphan trigger to be valid (warning only), got errors: %v", result.Errors)
	}
	if len(result.Warnings) == 0 {
		t.Fatal("expected at least one warning for orphan trigger node")
	}

	found := false
	for _, w := range result.Warnings {
		if w.NodeID == "t2" {
			found = true
		}
	}
	if !found {
		t.Fatalf("expected warning for orphan trigger t2, got: %v", result.Warnings)
	}
}

func TestOrphanActionIsInvalid(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "orphan-action",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
			{ID: "a2", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionActivateScene, Payload: `{"scene_id":"scene-1"}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("disconnected execution node must be invalid")
	}
}

func TestUnknownNodeType(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "unknown-type",
		Nodes: []Node{
			{ID: "x1", AutomationID: "auto-1", Type: NodeType("bogus"), Config: TriggerConfig{}},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected unknown node type to be invalid")
	}
}

func TestChainedOperators(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "chained-ops",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "t2", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.availability_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "op2", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorOr}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "t2", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "op2"},
			{AutomationID: "auto-1", FromNodeID: "op2", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected chained operators to be valid, got errors: %v", result.Errors)
	}
}

func TestMultipleActionsFromOperator(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "fan-out",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
			{ID: "a2", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionActivateScene, Payload: `{"scene_id":"scene-1"}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "a1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "a2"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected fan-out to actions to be valid, got errors: %v", result.Errors)
	}
}

func TestDisconnectedExecutionNodesAreInvalid(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "nodes-only",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("disconnected execution node must be invalid")
	}
}

func TestValidationErrorFormat(t *testing.T) {
	err := ValidationError{NodeID: "t1", Message: "something wrong"}
	expected := "node t1: something wrong"
	if err.Error() != expected {
		t.Fatalf("expected %q, got %q", expected, err.Error())
	}

	errNoNode := ValidationError{Message: "global issue"}
	if errNoNode.Error() != "global issue" {
		t.Fatalf("expected %q, got %q", "global issue", errNoNode.Error())
	}
}

func TestLargerCycle(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "large-cycle",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "op1", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
			{ID: "op2", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorOr}},
			{ID: "op3", AutomationID: "auto-1", Type: NodeOperator, Config: OperatorConfig{Kind: OperatorAnd}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "op1"},
			{AutomationID: "auto-1", FromNodeID: "op1", ToNodeID: "op2"},
			{AutomationID: "auto-1", FromNodeID: "op2", ToNodeID: "op3"},
			{AutomationID: "auto-1", FromNodeID: "op3", ToNodeID: "op1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected larger cycle (A->B->C->A) to be invalid")
	}

	foundCycle := false
	for _, err := range result.Errors {
		if err.NodeID == "" && len(err.Message) > 0 {
			foundCycle = true
		}
	}
	if !foundCycle {
		t.Fatal("expected a cycle error for larger cycle")
	}
}

func TestInvalidTriggerFilterExpressionIsRejected(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "bad-filter",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{
				EventType:  "device.state_changed",
				FilterExpr: "trigger.device_id == ", // syntax error
			}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected invalid filter_expr to fail validation")
	}

	found := false
	for _, err := range result.Errors {
		if err.NodeID == "t1" && err.Message != "" {
			found = true
		}
	}
	if !found {
		t.Fatalf("expected a filter-expression error on node t1, got: %v", result.Errors)
	}
}

func TestInvalidConditionExpressionIsRejected(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "bad-condition",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{EventType: "device.state_changed"}},
			{ID: "c1", AutomationID: "auto-1", Type: NodeCondition, Config: ConditionConfig{Expr: "1 +"}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "a1"},
			{AutomationID: "auto-1", FromNodeID: "c1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected invalid condition expr to fail validation")
	}

	found := false
	for _, err := range result.Errors {
		if err.NodeID == "c1" && err.Message != "" {
			found = true
		}
	}
	if !found {
		t.Fatalf("expected a condition-expression error on node c1, got: %v", result.Errors)
	}
}

func TestValidExpressionsAreAccepted(t *testing.T) {
	g := AutomationGraph{
		ID:   "auto-1",
		Name: "ok-exprs",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{
				EventType:  "device.state_changed",
				FilterExpr: `trigger.device_id == "sensor-1"`,
			}},
			{ID: "c1", AutomationID: "auto-1", Type: NodeCondition, Config: ConditionConfig{Expr: `time.hour >= 18`}},
			{ID: "a1", AutomationID: "auto-1", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on": true}`}},
		},
		Edges: []Edge{
			{AutomationID: "auto-1", FromNodeID: "t1", ToNodeID: "c1"},
			{AutomationID: "auto-1", FromNodeID: "c1", ToNodeID: "a1"},
		},
	}

	result := ValidateGraph(g)
	if !result.Valid() {
		t.Fatalf("expected valid expressions to pass, got errors: %v", result.Errors)
	}
}

func TestUnknownTriggerKindIsRejected(t *testing.T) {
	g := AutomationGraph{
		ID: "auto-1",
		Nodes: []Node{
			{ID: "t1", AutomationID: "auto-1", Type: NodeTrigger, Config: TriggerConfig{Kind: TriggerKind("button")}},
		},
	}

	result := ValidateGraph(g)
	if result.Valid() {
		t.Fatal("expected unknown trigger kind to fail validation")
	}
}

func TestIncomingWebhookTriggerValidation(t *testing.T) {
	tests := []struct {
		name   string
		config TriggerConfig
		valid  bool
	}{
		{
			name: "valid",
			config: TriggerConfig{
				Kind:       TriggerEvent,
				EventType:  string(eventbus.EventWebhookReceived),
				FilterExpr: "true",
				EndpointID: "hook-1",
				WebhookFilters: []webhook.FilterRule{{
					Source: webhook.FilterQuery, Path: "branch", Operator: webhook.FilterEquals,
					ValueType: webhook.FilterString, Value: "main",
				}},
			},
			valid: true,
		},
		{
			name: "missing endpoint",
			config: TriggerConfig{
				Kind: TriggerEvent, EventType: string(eventbus.EventWebhookReceived), FilterExpr: "true",
			},
		},
		{
			name: "invalid filter",
			config: TriggerConfig{
				Kind: TriggerEvent, EventType: string(eventbus.EventWebhookReceived), FilterExpr: "true", EndpointID: "hook-1",
				WebhookFilters: []webhook.FilterRule{{Source: webhook.FilterBody, Operator: webhook.FilterEquals}},
			},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			graph := AutomationGraph{
				ID: "auto-webhook",
				Nodes: []Node{
					{ID: "trigger", Type: NodeTrigger, Config: tt.config},
					{ID: "action", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "light-1", Payload: `{"on":true}`}},
				},
				Edges: []Edge{{FromNodeID: "trigger", ToNodeID: "action"}},
			}
			if got := ValidateGraph(graph).Valid(); got != tt.valid {
				t.Fatalf("valid = %v, want %v", got, tt.valid)
			}
		})
	}
}

func TestGraphStateReads(t *testing.T) {
	for _, tc := range []struct {
		name, event, filter, condition string
		badNode                        NodeID
	}{
		{"button as state", "device.state_changed", `trigger.payload.state.action == "on_press"`, "true", "t"},
		{"brackets", "device.state_changed", `trigger["payload"]["state"]["action"] != nil`, "true", "t"},
		{"optional member", "device.state_changed", `trigger.payload?.state?.action != nil`, "true", "t"},
		{"unknown property", "device.state_changed", `trigger.payload.state.unknown == 1`, "true", "t"},
		{"compound", "device.state_changed", "true", `device("b").battery > 30 && device("b").action == "hold"`, "c"},
		{"negated", "device.state_changed", "true", `!(device("b")["action"] == "single")`, "c"},
		{"aggregate", "device.state_changed", "true", `any_of("b", "action", "hold")`, "c"},
		{"since", "device.state_changed", "true", `since("b", "unknown") > 1`, "c"},
		{"group", "device.state_changed", "true", `group("g").temperature > 5`, "c"},
		{"action", "device.action_fired", `trigger.payload.action == "single"`, `device("b").battery > 30 && device("b").linkQuality > 1`, ""},
		{"custom color", "device.state_changed", `trigger.payload.state.color != nil`, `group("g").on || room("r").on`, ""},
		{"literal", "device.state_changed", `trigger.device_id == "trigger.payload.state.action"`, `avg_of("r", "battery") > 5`, ""},
		{"webhook", "webhook.received", `trigger.payload.state.action == "hold"`, "true", ""},
	} {
		t.Run(tc.name, func(t *testing.T) {
			trigger := TriggerConfig{EventType: tc.event, FilterExpr: tc.filter}
			if tc.event == "webhook.received" {
				trigger.EndpointID = "hook"
			}
			result := ValidateGraph(AutomationGraph{
				Nodes: []Node{
					{ID: "t", Type: NodeTrigger, Config: trigger},
					{ID: "c", Type: NodeCondition, Config: ConditionConfig{Expr: tc.condition}},
					{ID: "a", Type: NodeAction, Config: ActionConfig{ActionType: ActionSetDeviceState, TargetType: TargetDevice, TargetID: "lamp", Payload: `{"on":true}`}},
				},
				Edges: []Edge{{FromNodeID: "t", ToNodeID: "c"}, {FromNodeID: "c", ToNodeID: "a"}},
			})
			if tc.badNode == "" && !result.Valid() || tc.badNode != "" && (len(result.Errors) != 1 || result.Errors[0].NodeID != tc.badNode) {
				t.Fatalf("want invalid node %q, got %v", tc.badNode, result.Errors)
			}
		})
	}
}

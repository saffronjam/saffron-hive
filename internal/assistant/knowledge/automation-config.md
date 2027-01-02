# Typed authoring reference

These are GraphQL input and result types. Use discover for operation arguments and selection sets. Configuration objects contain exactly one matching variant.

<!-- source: api/schema.graphql sha256: aeeaacd649733b29504ef06b8ecd90d136882f879bddb78bc123d7bb94de8ed4 -->
<!-- source: api/authoring.graphql sha256: 94cecccfc4170523f56460467490e344939653c2172fed9a95b2a383e488f4b4 -->

```graphql
input AuthoringAttributeInput {
	capability: String!
	booleanValue: Boolean
	numberValue: Float
	stringValue: String
}
input AuthoringClauseInput {
	connector: AuthoringConnector
	subject: AuthoringClauseSubject!
	op: AuthoringClauseOp!
	values: [String!]
}
scalar AuthoringClauseOp
scalar AuthoringClauseSubject
input AuthoringColorInput {
	r: Int!
	g: Int!
	b: Int!
	x: Float
	y: Float
}
scalar AuthoringConnector
input AutomationActionInput {
	actionType: String!
	targetType: String
	targetId: String
	targetExpr: [AuthoringClauseInput!]
	payload: AutomationActionPayloadInput
}
input AutomationActionPayloadInput {
	roomIds: [String!]
	options: CleaningOptionsInput
	action: String
	on: Boolean
	brightness: Int
	colorTemp: Int
	color: AuthoringColorInput
	transition: Float
	targetTemperature: Float
	hvacMode: String
	fanMode: String
	swing: String
	sceneId: String
	scenes: [String!]
	effectId: String
	nativeName: String
	field: String
	delta: Float
	mode: String
	settings: [AuthoringAttributeInput!]
	alarmId: String
	severity: String
	kind: String
	message: String
}
input AutomationConditionInput {
	negate: Boolean = false
	mode: String!
	afterHour: Int
	afterMinute: Int
	beforeHour: Int
	beforeMinute: Int
	weekdays: [String!]
	targetType: String
	targetId: String
	"""
	Reported scalar DeviceState field in camelCase. Use a device_event trigger for button actions.
	"""
	property: String
	comparator: String
	value: AutomationLiteralInput
	customExpr: String
}
input AutomationConfigInput {
	trigger: AutomationTriggerInput
	condition: AutomationConditionInput
	operator: AutomationOperatorInput
	action: AutomationActionInput
	macro: AutomationMacroInput
}
input AutomationEdgeInput {
	fromNodeId: ID!
	toNodeId: ID!
}
input AutomationLiteralInput {
	stringValue: String
	numberValue: Float
	booleanValue: Boolean
	nullValue: Boolean
}
input AutomationMacroInput {
	name: String!
	negate: Boolean
	arguments: [JSON!]
}
input AutomationNodeInput {
	id: ID!
	type: String!
	config: AutomationConfigInput!
	positionX: Float! = 0
	positionY: Float! = 0
}
"""
Read-only compiled expression for the editor's preview and copy commands.
"""
type AutomationNodePreview {
	expression: String!
	cron: String!
}
input AutomationOperatorInput {
	kind: String!
}
input AutomationTriggerInput {
	mode: String!
	deviceId: String
	"""
	Reported scalar DeviceState field in camelCase. Use a device_event trigger for button actions.
	"""
	property: String
	comparator: String
	value: AutomationLiteralInput
	"""
	For device_event, an action offered by the selected device. Omit to match any action.
	"""
	eventValue: String
	eventType: String
	customExpr: String
	endpointId: String
	webhookFilters: [AutomationWebhookFilterInput!]
	scheduleSubmode: String
	cronExpr: String
	scheduleHour: Int
	scheduleMinute: Int
	scheduleSecond: Int
	scheduleWeekdays: [String!]
	scheduleIntervalValue: Int
	scheduleIntervalUnit: String
	graceMs: Int
	cooldownMs: Int
	holdMs: Int
}
input AutomationWebhookFilterInput {
	source: String
	path: String
	operator: String
	value: AutomationLiteralInput
}
input CleaningOptionsInput {
	suction: Int
	water: Int
	repeats: Int = 1
}
type ConfigurationIssue {
	code: String!
	path: String!
	nodeId: ID
	severity: String!
	message: String!
}
type ConfigurationValidation {
	valid: Boolean!
	issues: [ConfigurationIssue!]!
}
input CreateAutomationInput {
	name: String!
	enabled: Boolean!
	"""
	JSON object of named macros. Defaults to none.
	"""
	definitions: String
	nodes: [AutomationNodeInput!]!
	edges: [AutomationEdgeInput!]!
}
"""
Structured macro arguments. Other authoring fields use concrete types.
"""
scalar JSON
input UpdateAutomationInput {
	expectedRevision: Int!
	name: String
	icon: String
	enabled: Boolean
	"""
	JSON object of named macros.
	"""
	definitions: String
	nodes: [AutomationNodeInput!]
	edges: [AutomationEdgeInput!]
}
```

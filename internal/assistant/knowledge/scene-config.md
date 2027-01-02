# Typed authoring reference

These are GraphQL input and result types. Use discover for operation arguments and selection sets. Configuration objects contain exactly one matching variant.

<!-- source: api/schema.graphql sha256: aeeaacd649733b29504ef06b8ecd90d136882f879bddb78bc123d7bb94de8ed4 -->
<!-- source: api/authoring.graphql sha256: 94cecccfc4170523f56460467490e344939653c2172fed9a95b2a383e488f4b4 -->

```graphql
type Color {
	r: Int!
	g: Int!
	b: Int!
	x: Float!
	y: Float!
}
input ColorInput {
	r: Int!
	g: Int!
	b: Int!
	x: Float!
	y: Float!
}
input CreateSceneInput {
	name: String!
	definition: SceneDefinitionInput!
}
type DesiredSceneState {
	zones: [LightZone!]
	on: Boolean
	brightness: Int
	colorTemp: Int
	color: Color
	transition: Float
	targetTemperature: Float
	hvacMode: String
	fanMode: String
	swing: String
}
input DesiredSceneStateInput {
	zones: [LightZoneInput!]
	on: Boolean
	brightness: Int
	colorTemp: Int
	color: ColorInput
	transition: Float
	targetTemperature: Float
	hvacMode: String
	fanMode: String
	swing: String
}
input DynamicSceneSourceInput {
	source: VibeSourceInput
	brightness: Float
	movement: Float
	cycleSeconds: Float
	seed: String
}
input GuidedVibeRecipeInput {
	domain: VibeFieldDomain!
	seed: String!
	selectedIds: [ID!]!
}
type LightZone {
	hue: Float!
	saturation: Float!
	brightness: Float!
	kelvin: Int!
}
input LightZoneInput {
	hue: Float!
	saturation: Float!
	brightness: Float!
	kelvin: Int!
}
input PhotoSampleInput {
	domain: VibeFieldDomain!
	seed: String!
	width: Int!
	height: Int!
	rgbBase64: String!
}
input PresetVibeRecipeInput {
	presetId: ID!
	seed: String
}
type SceneAuthoredState {
	deviceId: ID!
	lighting: Boolean!
	state: DesiredSceneState!
}
input SceneAuthoringInput {
	targets: [SceneTargetInput!]!
	source: SceneStateSource! = DEFAULTS
	"""
	Used when CURRENT has no writable reported state.
	"""
	fallbackToDefaults: Boolean! = false
	"""
	Explicit desired values applied after selecting defaults or current state.
	"""
	desired: DesiredSceneStateInput
}
input SceneDefinitionInput {
	targets: [SceneTargetInput!]!
	lighting: SceneLightingInput!
	supportingStates: [SceneSupportingStateInput!]!
	excludedDeviceIds: [ID!]! = []
}
input SceneLightOverrideInput {
	deviceId: ID!
	kind: SceneLightOverrideKind!
	state: DesiredSceneStateInput
	effectId: ID
	nativeEffectName: String
}
enum SceneLightOverrideKind {
	state
	effect
	native_effect
}
input SceneLightingInput {
	patternId: ID
	dynamicSource: DynamicSceneSourceInput
	overrides: [SceneLightOverrideInput!]!
}
enum SceneStateSource {
	DEFAULTS
	CURRENT
}
input SceneSupportingStateInput {
	deviceId: ID!
	state: DesiredSceneStateInput!
}
input SceneTargetInput {
	id: ID
	targetType: SceneTargetType!
	targetId: ID
	expression: [TargetClauseInput!]
	name: String
}
enum SceneTargetType {
	device
	group
	room
	expression
}
enum TargetClauseConnector {
	and
	or
}
input TargetClauseInput {
	connector: TargetClauseConnector
	subject: TargetClauseSubject!
	op: TargetClauseOperator!
	values: [String!]!
}
enum TargetClauseOperator {
	is
	is_one_of
	is_not
	is_not_one_of
}
enum TargetClauseSubject {
	room
	group
	device
	device_type
	device_role
	writable_capability
	reported_capability
}
input UpdateSceneInput {
	expectedRevision: Int!
	name: String
	icon: String
	definition: SceneDefinitionInput
}
enum VibeFieldDomain {
	full_color
	white_ambience
}
input VibeSourceInput {
	preset: PresetVibeRecipeInput
	photo: PhotoSampleInput
	guided: GuidedVibeRecipeInput
}
```

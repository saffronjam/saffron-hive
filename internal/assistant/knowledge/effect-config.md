# Typed authoring reference

These are GraphQL input and result types. Use discover for operation arguments and selection sets. Configuration objects contain exactly one matching variant.

<!-- source: api/schema.graphql sha256: 679f7f2f6d3d391e885d7559511fd9110c7966e35ff90a44bcbe17e2054885cd -->
<!-- source: api/authoring.graphql sha256: 94cecccfc4170523f56460467490e344939653c2172fed9a95b2a383e488f4b4 -->

```graphql
input CreateEffectInput {
	pattern: PatternInput
	name: String!
	icon: String
	kind: EffectKind!
	nativeName: String
	loop: Boolean!
	durationMs: Int!
	tracks: [EffectTrackInput!]!
}
input EffectClipConfigInput {
	setOnOff: EffectSetOnOffClipConfigInput
	setBrightness: EffectSetBrightnessClipConfigInput
	setColor: EffectSetColorClipConfigInput
	nativeEffect: EffectNativeEffectClipConfigInput
}
input EffectClipInput {
	id: ID
	startMs: Int!
	transitionMinMs: Int!
	transitionMaxMs: Int!
	kind: EffectClipKind!
	config: EffectClipConfigInput!
}
enum EffectClipKind {
	SET_ON_OFF
	SET_BRIGHTNESS
	"""
	Sets the color of the target — either RGB or color temperature, distinguished
	by the config's "mode" field ("rgb" or "temp"). Required device capability is
	derived per-clip from the mode (color vs color_temp).
	"""
	SET_COLOR
	NATIVE_EFFECT
}
scalar EffectColorMode
enum EffectKind {
	PATTERN
	TIMELINE
	NATIVE
}
input EffectNativeEffectClipConfigInput {
	name: String!
}
input EffectSetBrightnessClipConfigInput {
	value: Int!
}
input EffectSetColorClipConfigInput {
	mode: EffectColorMode!
	rgb: EffectSetColorRGBValueInput
	temp: EffectSetColorTempValueInput
}
input EffectSetColorRGBValueInput {
	r: Int!
	g: Int!
	b: Int!
}
input EffectSetColorTempValueInput {
	mireds: Int!
}
input EffectSetOnOffClipConfigInput {
	value: Boolean!
}
input EffectTrackInput {
	id: ID
	name: String!
	clips: [EffectClipInput!]!
}
input PatternInput {
	stops: [PatternStopInput!]!
	motion: String!
	arrangement: String!
	angle: Float!
	reverse: Boolean!
	mirror: Boolean!
	repeat: Int!
	speed: Float!
	width: Float!
	brightness: Float!
}
input PatternStopInput {
	position: Float!
	color: String!
	brightness: Float!
}
input UpdateEffectInput {
	pattern: PatternInput
	expectedRevision: Int!
	id: ID!
	name: String
	icon: String
	loop: Boolean
	durationMs: Int
	nativeName: String
	tracks: [EffectTrackInput!]
}
```

/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation BrowserAutomationEditorCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n    }\n  }\n": typeof types.BrowserAutomationEditorCreateDocument,
    "\n  query BrowserAutomationEditorConfig($id: ID!) {\n    automation(id: $id) {\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n    }\n  }\n": typeof types.BrowserAutomationEditorConfigDocument,
    "\n  mutation BrowserAutomationEditorDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n": typeof types.BrowserAutomationEditorDeleteDocument,
    "\n  mutation BrowserAutomationEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n": typeof types.BrowserAutomationEditorSetLanguageDocument,
    "\n  query E2EAutomationsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n": typeof types.E2EAutomationsDevicesDocument,
    "\n  mutation E2ECreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": typeof types.E2ECreateAutomationDocument,
    "\n  query E2EAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": typeof types.E2EAutomationDocument,
    "\n  query E2EAutomations {\n    automations {\n      id\n      name\n      enabled\n    }\n  }\n": typeof types.E2EAutomationsDocument,
    "\n  mutation E2EUpdateAutomation($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": typeof types.E2EUpdateAutomationDocument,
    "\n  mutation E2EToggleAutomation($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      id\n      enabled\n    }\n  }\n": typeof types.E2EToggleAutomationDocument,
    "\n  mutation E2EDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n": typeof types.E2EDeleteAutomationDocument,
    "\n  mutation E2EAutomationsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n": typeof types.E2EAutomationsCreateGroupDocument,
    "\n  mutation E2EAutomationsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": typeof types.E2EAutomationsAddGroupMemberDocument,
    "\n  mutation E2EAutomationsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": typeof types.E2EAutomationsDeleteGroupDocument,
    "\n  mutation DashboardBrowserCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n": typeof types.DashboardBrowserCreateRoomDocument,
    "\n  mutation DashboardBrowserAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n": typeof types.DashboardBrowserAddMemberDocument,
    "\n  mutation DashboardBrowserCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n": typeof types.DashboardBrowserCreateSceneDocument,
    "\n  mutation DashboardBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": typeof types.DashboardBrowserDeleteRoomDocument,
    "\n  mutation DashboardBrowserDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": typeof types.DashboardBrowserDeleteSceneDocument,
    "\n  query E2EDevicesList {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": typeof types.E2EDevicesListDocument,
    "\n  query E2EDevice($id: ID!) {\n    device(id: $id) {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": typeof types.E2EDeviceDocument,
    "\n  query E2EZigbeeDeviceMetadata($id: ID!) {\n    device(id: $id) {\n      image {\n        version\n      }\n      zigbee2Mqtt {\n        ieeeAddress\n        networkAddress\n        supported\n        softwareBuildId\n        definitionUrl\n        definition {\n          model\n          vendor\n          description\n          supportsOta\n        }\n        ota {\n          state\n          installedVersion\n          latestVersion\n          progress\n        }\n        bridgeInfo {\n          adapterType\n          firmwareVersion\n          channel\n          panId\n          extendedPanId\n          zigbee2MqttVersion\n          zigbee2MqttCommit\n          zigbeeHerdsmanVersion\n          zigbeeHerdsmanConvertersVersion\n        }\n      }\n    }\n  }\n": typeof types.E2EZigbeeDeviceMetadataDocument,
    "\n  mutation E2ESetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n    setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n  }\n": typeof types.E2ESetDeviceStateDocument,
    "\n  mutation E2EUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n": typeof types.E2EUpdateDeviceDocument,
    "\n  subscription E2EDevicesDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n      }\n    }\n  }\n": typeof types.E2EDevicesDeviceStateChangedDocument,
    "\n  mutation BrowserEditorCreateEffect($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      id\n    }\n  }\n": typeof types.BrowserEditorCreateEffectDocument,
    "\n  mutation BrowserEditorDeleteEffect($id: ID!) {\n    deleteEffect(id: $id)\n  }\n": typeof types.BrowserEditorDeleteEffectDocument,
    "\n  mutation BrowserEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n": typeof types.BrowserEditorSetLanguageDocument,
    "\n  query E2EErrorsScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n    }\n  }\n": typeof types.E2EErrorsSceneDocument,
    "\n  query E2EErrorsAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n    }\n  }\n": typeof types.E2EErrorsAutomationDocument,
    "\n  mutation E2EErrorsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": typeof types.E2EErrorsAddGroupMemberDocument,
    "\n  mutation E2EErrorsDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": typeof types.E2EErrorsDeleteSceneDocument,
    "\n  mutation E2EErrorsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n    }\n  }\n": typeof types.E2EErrorsCreateGroupDocument,
    "\n  mutation E2EErrorsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": typeof types.E2EErrorsDeleteGroupDocument,
    "\n  mutation E2ECreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n": typeof types.E2ECreateGroupDocument,
    "\n  mutation E2EAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n      members {\n        id\n        memberType\n        memberId\n        device {\n          id\n          name\n        }\n      }\n    }\n  }\n": typeof types.E2EAddGroupMemberDocument,
    "\n  query E2EGroup($id: ID!) {\n    group(id: $id) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n": typeof types.E2EGroupDocument,
    "\n  mutation E2EDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": typeof types.E2EDeleteGroupDocument,
    "\n  query E2EGroups {\n    groups {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n": typeof types.E2EGroupsDocument,
    "\n  mutation E2EUpdateGroup($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n": typeof types.E2EUpdateGroupDocument,
    "\n  mutation E2ERemoveGroupMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      id\n      members {\n        id\n      }\n    }\n  }\n": typeof types.E2ERemoveGroupMemberDocument,
    "\n  query E2EGroupsDevices {\n    devices {\n      id\n      name\n    }\n  }\n": typeof types.E2EGroupsDevicesDocument,
    "\n  mutation BrowserGuestCreate($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n    }\n  }\n": typeof types.BrowserGuestCreateDocument,
    "\n  mutation BrowserGuestDelete($id: ID!) {\n    deleteGuest(id: $id)\n  }\n": typeof types.BrowserGuestDeleteDocument,
    "\n  mutation E2ECreateGuest($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n      name\n      language\n      expiresAt\n      createdAt\n    }\n  }\n": typeof types.E2ECreateGuestDocument,
    "\n  mutation E2EExtendGuest($id: ID!) {\n    extendGuest(id: $id, durationMinutes: 60) {\n      id\n      expiresAt\n    }\n  }\n": typeof types.E2EExtendGuestDocument,
    "\n  mutation E2EDeleteGuest($id: ID!) {\n    deleteGuest(id: $id)\n  }\n": typeof types.E2EDeleteGuestDocument,
    "\n  query LocaleBootstrapState {\n    me {\n      language\n    }\n    settings {\n      key\n      value\n    }\n    devices {\n      id\n      friendlyName\n    }\n  }\n": typeof types.LocaleBootstrapStateDocument,
    "\n  mutation LocaleBootstrapUpdateLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n": typeof types.LocaleBootstrapUpdateLanguageDocument,
    "\n  mutation LocaleBootstrapUpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n    updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n      key\n      value\n    }\n  }\n": typeof types.LocaleBootstrapUpdateSettingDocument,
    "\n  mutation LocaleBootstrapCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n": typeof types.LocaleBootstrapCreateRoomDocument,
    "\n  mutation LocaleBootstrapDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": typeof types.LocaleBootstrapDeleteRoomDocument,
    "\n  mutation LocaleBootstrapAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n": typeof types.LocaleBootstrapAddRoomMemberDocument,
    "\n  mutation LocaleBootstrapCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n": typeof types.LocaleBootstrapCreateSceneDocument,
    "\n  mutation LocaleBootstrapDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": typeof types.LocaleBootstrapDeleteSceneDocument,
    "\n  query BrowserSceneFixtures {\n    devices {\n      id\n      friendlyName\n      type\n    }\n    vibePresets {\n      id\n    }\n  }\n": typeof types.BrowserSceneFixturesDocument,
    "\n  mutation BrowserSceneCreateStructure($room: CreateRoomInput!, $group: CreateGroupInput!) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n  }\n": typeof types.BrowserSceneCreateStructureDocument,
    "\n  mutation BrowserSceneAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n": typeof types.BrowserSceneAddRoomMemberDocument,
    "\n  mutation BrowserSceneAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": typeof types.BrowserSceneAddGroupMemberDocument,
    "\n  mutation BrowserSceneDeleteFixtures($roomId: ID!, $groupId: ID!) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n  }\n": typeof types.BrowserSceneDeleteFixturesDocument,
    "\n  mutation BrowserSceneDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n": typeof types.BrowserSceneDeleteDocument,
    "\n  query E2EScenesDevices {\n    devices {\n      id\n      name\n      type\n    }\n  }\n": typeof types.E2EScenesDevicesDocument,
    "\n  mutation E2ECreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": typeof types.E2ECreateSceneDocument,
    "\n  mutation E2EApplyScene($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      id\n      name\n    }\n  }\n": typeof types.E2EApplySceneDocument,
    "\n  query E2EScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": typeof types.E2ESceneDocument,
    "\n  mutation E2EDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": typeof types.E2EDeleteSceneDocument,
    "\n  query E2EScenes {\n    scenes {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": typeof types.E2EScenesDocument,
    "\n  mutation E2EUpdateScene($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": typeof types.E2EUpdateSceneDocument,
    "\n  mutation E2EScenesCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n": typeof types.E2EScenesCreateGroupDocument,
    "\n  mutation E2EScenesAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": typeof types.E2EScenesAddGroupMemberDocument,
    "\n  mutation E2EScenesDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": typeof types.E2EScenesDeleteGroupDocument,
    "\n  mutation BrowserSearchCreateFixtures(\n    $room: CreateRoomInput!\n    $group: CreateGroupInput!\n    $scene: CreateSceneInput!\n    $automation: CreateAutomationInput!\n    $effect: CreateEffectInput!\n    $alarm: RaiseAlarmInput!\n  ) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n    scene: createScene(input: $scene) {\n      id\n    }\n    automation: createAutomation(input: $automation) {\n      id\n    }\n    effect: createEffect(input: $effect) {\n      id\n    }\n    alarm: raiseAlarm(input: $alarm) {\n      id\n    }\n  }\n": typeof types.BrowserSearchCreateFixturesDocument,
    "\n  mutation BrowserSearchDeleteFixtures(\n    $roomId: ID!\n    $groupId: ID!\n    $sceneId: ID!\n    $automationId: ID!\n    $effectId: ID!\n    $alarmId: ID!\n  ) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n    deleteScene(id: $sceneId)\n    deleteAutomation(id: $automationId) {\n      count\n    }\n    deleteEffect(id: $effectId)\n    deleteAlarm(alarmId: $alarmId)\n  }\n": typeof types.BrowserSearchDeleteFixturesDocument,
    "\n  query BrowserSearchMaintenanceTasks {\n    maintenanceTasks {\n      kind\n    }\n  }\n": typeof types.BrowserSearchMaintenanceTasksDocument,
    "\n  query BrowserSearchDevices {\n    devices {\n      id\n      friendlyName\n    }\n  }\n": typeof types.BrowserSearchDevicesDocument,
    "\n  query E2EDevices {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n    }\n  }\n": typeof types.E2EDevicesDocument,
    "\n  mutation HistoryBrowserCreateRoom {\n    createRoom(input: { name: \"History cache room\" }) {\n      id\n    }\n  }\n": typeof types.HistoryBrowserCreateRoomDocument,
    "\n  mutation HistoryBrowserAddSensor($roomId: ID!) {\n    addRoomMember(\n      input: { roomId: $roomId, memberType: \"device\", memberId: \"0x00158d0004d5e6f7\" }\n    ) {\n      id\n    }\n  }\n": typeof types.HistoryBrowserAddSensorDocument,
    "\n  mutation HistoryBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": typeof types.HistoryBrowserDeleteRoomDocument,
    "\n  query E2EStateHistoryDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n": typeof types.E2EStateHistoryDevicesDocument,
    "\n  query E2EStateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n": typeof types.E2EStateHistoryDocument,
    "\n  subscription E2EDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": typeof types.E2EDeviceStateChangedDocument,
    "\n  subscription E2EDeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n": typeof types.E2EDeviceAvailabilityChangedDocument,
    "\n  subscription E2EDeviceAdded {\n    deviceAdded {\n      id\n      friendlyName\n      type\n      source\n    }\n  }\n": typeof types.E2EDeviceAddedDocument,
    "\n  subscription E2EDeviceRemoved {\n    deviceRemoved\n  }\n": typeof types.E2EDeviceRemovedDocument,
    "\n  subscription E2EAutomationNodeActivated($automationId: ID) {\n    automationNodeActivated(automationId: $automationId) {\n      automationId\n      nodeId\n      active\n    }\n  }\n": typeof types.E2EAutomationNodeActivatedDocument,
    "\n  subscription E2EDeviceStateChangedFiltered($deviceId: ID) {\n    deviceStateChanged(deviceId: $deviceId) {\n      deviceId\n      state {\n        on\n        brightness\n        temperature\n        humidity\n      }\n    }\n  }\n": typeof types.E2EDeviceStateChangedFilteredDocument,
    "\n  query E2ESubscriptionsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n": typeof types.E2ESubscriptionsDevicesDocument,
    "\n  mutation E2ESubscriptionsCreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      nodes {\n        id\n        type\n      }\n    }\n  }\n": typeof types.E2ESubscriptionsCreateAutomationDocument,
    "\n  mutation E2ESubscriptionsDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n": typeof types.E2ESubscriptionsDeleteAutomationDocument,
    "\n  mutation E2ECreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      username\n      name\n      avatarPath\n      theme\n      hapticsEnabled\n    }\n  }\n": typeof types.E2ECreateUserDocument,
    "\n  mutation E2EUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n    updateCurrentUser(input: $input) {\n      id\n      name\n      theme\n      hapticsEnabled\n    }\n  }\n": typeof types.E2EUpdateCurrentUserDocument,
    "\n  mutation E2EDeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n": typeof types.E2EDeleteUserDocument,
    "\n  mutation E2EResetPassword($id: ID!, $p: String!) {\n    resetUserPassword(id: $id, newPassword: $p)\n  }\n": typeof types.E2EResetPasswordDocument,
    "\n  query E2EMe {\n    me {\n      id\n      username\n      name\n      theme\n      hapticsEnabled\n      avatarPath\n    }\n  }\n": typeof types.E2EMeDocument,
    "\n  query E2EWebSocketRecoveryDeviceState($id: ID!) {\n    device(id: $id) {\n      state {\n        brightness\n      }\n    }\n  }\n": typeof types.E2EWebSocketRecoveryDeviceStateDocument,
    "\n  query E2EWebSocketRecoveryLogs {\n    logs(limit: 1000) {\n      message\n      attrs\n    }\n  }\n": typeof types.E2EWebSocketRecoveryLogsDocument,
    "\n  query E2EZigbeeMetadataReady($id: ID!) {\n    device(id: $id) {\n      zigbee2Mqtt {\n        ieeeAddress\n      }\n    }\n  }\n": typeof types.E2EZigbeeMetadataReadyDocument,
    "\n  query E2EMaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n    }\n  }\n": typeof types.E2EMaintenanceTasksDocument,
    "\n  query Activity($filter: ActivityFilter) {\n    activity(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n": typeof types.ActivityDocument,
    "\n  subscription ActivityStream($filter: ActivityFilter) {\n    activityStream(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n": typeof types.ActivityStreamDocument,
    "\n  query ActivityCatalog {\n    activityCatalog {\n      timezone\n      fields {\n        name\n        kind\n      }\n      sources {\n        kind\n        id\n        name\n        fields\n      }\n    }\n  }\n": typeof types.ActivityCatalogDocument,
    "\n  query ActivityReport(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $cursor: String\n  ) {\n    activityReport(filter: $filter, conditions: $conditions, cursor: $cursor) {\n      answer\n      href\n      since\n      until\n      count\n      transitions\n      matchingDevices\n      activeAtEnd\n      durationSeconds\n      minimum\n      maximum\n      incomplete\n      next\n      items {\n        id\n        deviceId\n        name\n        start\n        end\n        values {\n          field\n          value\n          maximum\n        }\n        carried\n        ongoing\n      }\n    }\n  }\n": typeof types.ActivityReportDocument,
    "\n  mutation AskActivity($question: String!, $selection: ID, $unit: String) {\n    askActivity(question: $question, selection: $selection, unit: $unit) {\n      href\n      clarification\n      choices {\n        kind\n        id\n        name\n      }\n    }\n  }\n": typeof types.AskActivityDocument,
    "\n  mutation ChatAboutActivity(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $question: String\n    $clientId: ID!\n  ) {\n    chatAboutActivity(\n      filter: $filter\n      conditions: $conditions\n      question: $question\n      clientId: $clientId\n    ) {\n      id\n    }\n  }\n": typeof types.ChatAboutActivityDocument,
    "\n  fragment AssistantConversationFields on AssistantConversation {\n    id\n    autoTitle\n    titleOverride\n    revision\n    updatedAt\n    forms {\n      id\n      runId\n      title\n      description\n      revision\n      fields {\n        key\n        kind\n        label\n        section\n        description\n        min\n        max\n        step\n        options\n        revision\n        value {\n          text\n          number\n          boolean\n          attachmentId\n        }\n      }\n    }\n    messages {\n      id\n      role\n      text\n      attachments {\n        id\n        name\n        mime\n      }\n      createdAt\n      runId\n    }\n    actions {\n      id\n      runId\n      status\n      title\n      description\n      buttonLabel\n      targets {\n        id\n        name\n        href\n      }\n      inputs {\n        path\n        label\n        required\n      }\n      needsConfirmation\n      result\n      hasPrivateResult\n    }\n    runs {\n      id\n      state\n      activity\n      model\n      startedAt\n      finishedAt\n    }\n  }\n": typeof types.AssistantConversationFieldsFragmentDoc,
    "\n  query AssistantChatList {\n    assistantConversations {\n      id\n      autoTitle\n      titleOverride\n      revision\n      updatedAt\n    }\n    claudeConfig {\n      enabled\n      model\n      ready\n    }\n  }\n": typeof types.AssistantChatListDocument,
    "\n  query AssistantChatGet($id: ID!) {\n    assistantConversation(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatGetDocument,
    "\n  subscription AssistantChatWatch($id: ID!) {\n    assistantConversationChanged(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatWatchDocument,
    "\n  mutation AssistantChatCreate {\n    createAssistantConversation {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatCreateDocument,
    "\n  mutation AssistantChatRename($id: ID!, $title: String!) {\n    renameAssistantConversation(id: $id, title: $title) {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatRenameDocument,
    "\n  mutation AssistantChatDelete($id: ID!) {\n    deleteAssistantConversation(id: $id)\n  }\n": typeof types.AssistantChatDeleteDocument,
    "\n  mutation AssistantChatSend($input: AssistantMessageInput!) {\n    sendAssistantMessage(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatSendDocument,
    "\n  mutation AssistantChatStop($id: ID!) {\n    stopAssistantRun(conversationId: $id)\n  }\n": typeof types.AssistantChatStopDocument,
    "\n  mutation AssistantChatRespond($input: AssistantActionResponseInput!) {\n    respondToAssistantAction(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatRespondDocument,
    "\n  subscription ApplicationChanged {\n    applicationChanged\n  }\n": typeof types.ApplicationChangedDocument,
    "\n  query AssistantPrivateResult($conversationId: ID!, $actionId: ID!) {\n    assistantActionPrivateResult(conversationId: $conversationId, actionId: $actionId)\n  }\n": typeof types.AssistantPrivateResultDocument,
    "\n  mutation AssistantChatUpdateField($input: AssistantFieldUpdateInput!) {\n    updateAssistantField(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n": typeof types.AssistantChatUpdateFieldDocument,
    "\n    mutation DeleteAlarm($alarmId: ID!) {\n      deleteAlarm(alarmId: $alarmId)\n    }\n  ": typeof types.DeleteAlarmDocument,
    "\n    mutation BatchDeleteAlarms($alarmIds: [ID!]!) {\n      batchDeleteAlarms(alarmIds: $alarmIds)\n    }\n  ": typeof types.BatchDeleteAlarmsDocument,
    "\n    mutation DashboardApplianceCardSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  ": typeof types.DashboardApplianceCardSetDeviceStateDocument,
    "\n    query DashboardIntegrations {\n      integrations {\n        provider\n        kind\n        configured\n      }\n    }\n  ": typeof types.DashboardIntegrationsDocument,
    "\n    mutation DeviceActionMenuSimulate($deviceId: ID!, $action: String!) {\n      simulateDeviceAction(deviceId: $deviceId, action: $action)\n    }\n  ": typeof types.DeviceActionMenuSimulateDocument,
    "\n    mutation DeviceRunCommand($deviceId: ID!, $capability: String!, $value: String!) {\n      runDeviceCommand(deviceId: $deviceId, capability: $capability, value: $value)\n    }\n  ": typeof types.DeviceRunCommandDocument,
    "\n    mutation DeviceTableSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  ": typeof types.DeviceTableSetDeviceStateDocument,
    "\n    mutation UpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  ": typeof types.UpdateDeviceDocument,
    "\n    mutation MarkDevicesSeen($ids: [ID!]!) {\n      markDevicesSeen(ids: $ids)\n    }\n  ": typeof types.MarkDevicesSeenDocument,
    "\n    query EffectRunTargetDrawerNativeSupport($name: String!) {\n      nativeEffectSupport(name: $name) {\n        deviceId\n        status\n      }\n    }\n  ": typeof types.EffectRunTargetDrawerNativeSupportDocument,
    "\n    subscription EffectRunTargetDrawerNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  ": typeof types.EffectRunTargetDrawerNativeSupportChangedDocument,
    "\n    query EffectTimelineEditorNativeOptions {\n      nativeEffectOptions {\n        name\n        displayName\n        confirmedDeviceCount\n        untestedDeviceCount\n        unsupportedDeviceCount\n      }\n    }\n  ": typeof types.EffectTimelineEditorNativeOptionsDocument,
    "\n    subscription EffectTimelineNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  ": typeof types.EffectTimelineNativeSupportChangedDocument,
    "\n              mutation SetGradient($target: CommandTargetInput!, $state: DeviceStateInput!) {\n                setTargetState(target: $target, state: $state)\n              }\n            ": typeof types.SetGradientDocument,
    "\n    query GuestSessionCurrent {\n      currentGuest {\n        id\n        expiresAt\n      }\n    }\n  ": typeof types.GuestSessionCurrentDocument,
    "\n    subscription GuestSessionChanged {\n      guestChanged {\n        kind\n        guest {\n          id\n          expiresAt\n        }\n      }\n    }\n  ": typeof types.GuestSessionChangedDocument,
    "\n    mutation RetryIntegration($provider: String!) {\n      retryIntegration(provider: $provider)\n    }\n  ": typeof types.RetryIntegrationDocument,
    "\n      subscription LightEffectPlayback($type: String!, $id: ID!) {\n        effectPlayback(targetType: $type, targetId: $id) {\n          effectId\n          nativeName\n        }\n      }\n    ": typeof types.LightEffectPlaybackDocument,
    "\n    query MyPasskeys {\n      myPasskeys {\n        id\n        revision\n        name\n        rpId\n        createdAt\n        lastUsedAt\n      }\n    }\n  ": typeof types.MyPasskeysDocument,
    "\n    mutation RenamePasskey($id: ID!, $expectedRevision: Int!, $name: String!) {\n      renamePasskey(id: $id, expectedRevision: $expectedRevision, name: $name) {\n        id\n        revision\n        name\n      }\n    }\n  ": typeof types.RenamePasskeyDocument,
    "\n    mutation RemovePasskey($id: ID!, $expectedRevision: Int!, $proof: PasskeyProofInput!) {\n      removePasskey(id: $id, expectedRevision: $expectedRevision, proof: $proof)\n    }\n  ": typeof types.RemovePasskeyDocument,
    "\n          query IntegrationDevices($provider: String!) {\n            providerInventory(provider: $provider) {\n              autoAdd\n              revision\n              devices {\n                externalId\n                friendlyName\n                model\n                type\n                capabilities {\n                  name\n                  type\n                  label\n                  canSet\n                  canGet\n                  reportsValue\n                  valueMax\n                }\n                device {\n                  id\n                  revision\n                  name\n                  friendlyName\n                  disabled\n                  detached\n                  available\n                }\n              }\n            }\n          }\n        ": typeof types.IntegrationDevicesDocument,
    "\n            mutation AddToHive($provider: String!, $ids: [ID!]!) {\n              addDevices(provider: $provider, ids: $ids)\n            }\n          ": typeof types.AddToHiveDocument,
    "\n          mutation InventoryRename($id: ID!, $input: UpdateDeviceInput!) {\n            updateDevice(id: $id, input: $input) {\n              id\n              revision\n              name\n            }\n          }\n        ": typeof types.InventoryRenameDocument,
    "\n              mutation AutoAddDevices(\n                $provider: String!\n                $enabled: Boolean!\n                $expectedRevision: Int!\n              ) {\n                setProviderAutoAdd(\n                  provider: $provider\n                  enabled: $enabled\n                  expectedRevision: $expectedRevision\n                )\n              }\n            ": typeof types.AutoAddDevicesDocument,
    "\n        query RemovalPreview($ids: [ID!]!) {\n          deviceRemovalImpact(ids: $ids) {\n            snapshot\n            names\n            dependencies\n          }\n        }\n      ": typeof types.RemovalPreviewDocument,
    "\n            mutation PurgeIntegration(\n              $provider: String!\n              $confirmation: String!\n              $snapshot: String!\n            ) {\n              deleteIntegration(\n                provider: $provider\n                removeDevices: true\n                confirmation: $confirmation\n                snapshot: $snapshot\n              )\n            }\n          ": typeof types.PurgeIntegrationDocument,
    "\n            mutation RemoveFromHive($ids: [ID!]!, $confirmation: String!, $snapshot: String!) {\n              removeDevices(ids: $ids, confirmation: $confirmation, snapshot: $snapshot)\n            }\n          ": typeof types.RemoveFromHiveDocument,
    "\n    query SceneCreateVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n        minimumLightness\n        maximumLightness\n      }\n    }\n  ": typeof types.SceneCreateVibePreviewDocument,
    "\n    query SceneOutputRate {\n      zigbee2MqttConfig {\n        continuousCommandsPerSecond\n        activeContinuousDeviceIds\n      }\n    }\n  ": typeof types.SceneOutputRateDocument,
    "\n    query GuidedVibeChoices($input: GuidedVibeRoundInput!) {\n      guidedVibeRound(input: $input) {\n        round\n        canFinish\n        complete\n        options {\n          id\n          labelId\n          preview {\n            width\n            height\n            pixels {\n              r\n              g\n              b\n            }\n            swatches {\n              x\n              y\n              color {\n                r\n                g\n                b\n              }\n            }\n          }\n        }\n      }\n    }\n  ": typeof types.GuidedVibeChoicesDocument,
    "\n    query SceneEditorVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n    }\n  ": typeof types.SceneEditorVibePreviewDocument,
    "\n  mutation RunEffect($effectId: ID!, $targetType: String!, $targetId: ID!) {\n    runEffect(effectId: $effectId, targetType: $targetType, targetId: $targetId) {\n      id\n    }\n  }\n": typeof types.RunEffectDocument,
    "\n  mutation RunNativeEffect($nativeName: String!, $targetType: String!, $targetId: ID!) {\n    runNativeEffect(nativeName: $nativeName, targetType: $targetType, targetId: $targetId) {\n      runId\n      devices {\n        deviceId\n        status\n      }\n    }\n  }\n": typeof types.RunNativeEffectDocument,
    "\n  mutation StopLightEffect($targetType: String!, $targetId: ID!) {\n    stopEffect(targetType: $targetType, targetId: $targetId)\n  }\n": typeof types.StopLightEffectDocument,
    "\n  fragment AutomationConfigFields on AutomationConfig {\n    trigger {\n      mode\n      deviceId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      eventValue\n      eventType\n      customExpr\n      endpointId\n      webhookFilters {\n        source\n        path\n        operator\n        value {\n          stringValue\n          numberValue\n          booleanValue\n          nullValue\n        }\n      }\n      scheduleSubmode\n      cronExpr\n      scheduleHour\n      scheduleMinute\n      scheduleSecond\n      scheduleWeekdays\n      scheduleIntervalValue\n      scheduleIntervalUnit\n      graceMs\n      cooldownMs\n      holdMs\n    }\n    condition {\n      negate\n      mode\n      afterHour\n      afterMinute\n      beforeHour\n      beforeMinute\n      weekdays\n      targetType\n      targetId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      customExpr\n    }\n    operator {\n      kind\n    }\n    action {\n      actionType\n      targetType\n      targetId\n      targetExpr {\n        connector\n        subject\n        op\n        values\n      }\n      payload {\n        roomIds\n        options {\n          suction\n          water\n          repeats\n        }\n        action\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        sceneId\n        scenes\n        effectId\n        nativeName\n        field\n        delta\n        mode\n        settings {\n          capability\n          booleanValue\n          numberValue\n          stringValue\n        }\n        alarmId\n        severity\n        kind\n        message\n      }\n    }\n    macro {\n      name\n      negate\n      arguments\n    }\n  }\n": typeof types.AutomationConfigFieldsFragmentDoc,
    "\n  fragment EffectClipConfigFields on EffectClipConfig {\n    setOnOff {\n      value\n    }\n    setBrightness {\n      value\n    }\n    setColor {\n      mode\n      rgb {\n        r\n        g\n        b\n      }\n      temp {\n        mireds\n      }\n    }\n    nativeEffect {\n      name\n    }\n  }\n": typeof types.EffectClipConfigFieldsFragmentDoc,
    "\n  query AutomationAuthoringPreview($type: String!, $config: AutomationConfigInput!) {\n    automationNodePreview(type: $type, config: $config) {\n      expression\n      cron\n    }\n  }\n": typeof types.AutomationAuthoringPreviewDocument,
    "\n  query SceneAuthoring($input: SceneAuthoringInput!) {\n    sceneAuthoring(input: $input) {\n      deviceId\n      lighting\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n  }\n": typeof types.SceneAuthoringDocument,
    "\n  query Automation($id: ID!) {\n    automation(id: $id) {\n      revision\n      id\n      name\n      icon\n      enabled\n      validation {\n        valid\n        issues {\n          code\n          path\n          nodeId\n          severity\n          message\n        }\n      }\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n        positionX\n        positionY\n        runtimeState\n        pendingUntil\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": typeof types.AutomationDocument,
    "\n  query EffectEdit($id: ID!) {\n    effect(id: $id) {\n      revision\n      id\n      name\n      icon\n      kind\n      nativeName\n      pattern {\n        stops {\n          position\n          color\n          brightness\n        }\n        motion\n        arrangement\n        angle\n        reverse\n        mirror\n        repeat\n        speed\n        width\n        brightness\n      }\n      loop\n      durationMs\n      requiredCapabilities\n      tracks {\n        id\n        index\n        name\n        clips {\n          id\n          startMs\n          transitionMinMs\n          transitionMaxMs\n          kind\n          config {\n            ...EffectClipConfigFields\n          }\n        }\n      }\n    }\n  }\n": typeof types.EffectEditDocument,
    "\n  mutation MapPageSetDisplayColor($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      revision\n      id\n      displayColor\n      displayBrightness\n    }\n  }\n": typeof types.MapPageSetDisplayColorDocument,
    "\n  query MapNetworkTopologies {\n    networkTopologies {\n      provider\n      scannedAt\n      nodes {\n        id\n        deviceId\n        role\n      }\n      links {\n        source\n        target\n        kind\n        quality\n        stale\n      }\n    }\n  }\n": typeof types.MapNetworkTopologiesDocument,
    "\n  subscription MapPageTopologyUpdated {\n    networkTopologyUpdated {\n      provider\n      scannedAt\n    }\n  }\n": typeof types.MapPageTopologyUpdatedDocument,
    "\n  subscription MapPageDeviceTx {\n    deviceStateChanged {\n      deviceId\n    }\n  }\n": typeof types.MapPageDeviceTxDocument,
    "\n  subscription MapPageActionTx {\n    deviceActionFired {\n      deviceId\n    }\n  }\n": typeof types.MapPageActionTxDocument,
    "\n  query setupStatus {\n    setupStatus {\n      hasInitialUser\n    }\n  }\n": typeof types.SetupStatusDocument,
    "\n  query Me {\n    me {\n      revision\n      id\n      username\n      name\n      avatarPath\n      theme\n      timeFormat\n      temperatureUnit\n      hapticsEnabled\n      language\n      createdAt\n      mustChangePassword\n    }\n  }\n": typeof types.MeDocument,
    "\n  query LocalizedNamesBootstrap {\n    localizedNameSets {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n    settings {\n      key\n      value\n    }\n  }\n": typeof types.LocalizedNamesBootstrapDocument,
    "\n  mutation GroupCommandsSetTargetState($target: CommandTargetInput!, $state: DeviceStateInput!) {\n    setTargetState(target: $target, state: $state)\n  }\n": typeof types.GroupCommandsSetTargetStateDocument,
    "\n  mutation BeginPasskeyLogin {\n    beginPasskeyLogin {\n      id\n      options\n    }\n  }\n": typeof types.BeginPasskeyLoginDocument,
    "\n  mutation BeginPasskeyVerification($removeId: ID) {\n    beginPasskeyVerification(removeId: $removeId) {\n      id\n      options\n    }\n  }\n": typeof types.BeginPasskeyVerificationDocument,
    "\n  mutation BeginPasskeyRegistration($proof: PasskeyProofInput!) {\n    beginPasskeyRegistration(proof: $proof) {\n      id\n      options\n    }\n  }\n": typeof types.BeginPasskeyRegistrationDocument,
    "\n  mutation FinishPasskeyRegistration($response: PasskeyResponseInput!, $name: String) {\n    finishPasskeyRegistration(response: $response, name: $name) {\n      id\n    }\n  }\n": typeof types.FinishPasskeyRegistrationDocument,
    "\n  query ActiveAlarms {\n    alarms {\n      id\n      latestRowId\n      severity\n      kind\n      message\n      messageCode\n      messageArguments\n      source\n      count\n      firstRaisedAt\n      lastRaisedAt\n    }\n  }\n": typeof types.ActiveAlarmsDocument,
    "\n  subscription AlarmEvents {\n    alarmEvent {\n      kind\n      clearedAlarmId\n      alarm {\n        id\n        latestRowId\n        severity\n        kind\n        message\n        messageCode\n        messageArguments\n        source\n        count\n        firstRaisedAt\n        lastRaisedAt\n      }\n    }\n  }\n": typeof types.AlarmEventsDocument,
    "\n  query AssistantAvailability {\n    integrations {\n      provider\n      configured\n      enabled\n    }\n  }\n": typeof types.AssistantAvailabilityDocument,
    "\n  fragment AutomationFields on AutomationGraph {\n    revision\n    id\n    name\n    icon\n    enabled\n    lastFiredAt\n    nodes {\n      id\n      type\n      config {\n        ...AutomationConfigFields\n      }\n    }\n    edges {\n      fromNodeId\n      toNodeId\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": typeof types.AutomationFieldsFragmentDoc,
    "\n  query AutomationsStore {\n    automations {\n      ...AutomationFields\n    }\n  }\n": typeof types.AutomationsStoreDocument,
    "\n  mutation AutomationsStoreCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n": typeof types.AutomationsStoreCreateDocument,
    "\n  mutation AutomationsStoreUpdate($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      application {\n        success\n      }\n      revision\n      ...AutomationFields\n    }\n  }\n": typeof types.AutomationsStoreUpdateDocument,
    "\n  mutation AutomationsStoreToggle($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n": typeof types.AutomationsStoreToggleDocument,
    "\n  mutation AutomationsStoreDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n      application {\n        success\n      }\n    }\n  }\n": typeof types.AutomationsStoreDeleteDocument,
    "\n  mutation AutomationsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteAutomations(ids: $ids) {\n      count\n      application {\n        success\n      }\n    }\n  }\n": typeof types.AutomationsStoreBatchDeleteDocument,
    "\n  fragment CleaningTaskFields on CleaningTask {\n    id\n    scope\n    deviceId\n    mapId\n    roomIds\n    state\n    origin\n    elapsedMinutes\n    cleanedArea\n    error\n    createdAt\n    updatedAt\n    completedAt\n  }\n": typeof types.CleaningTaskFieldsFragmentDoc,
    "\n  fragment CleaningMapFields on CleaningMap {\n    revision\n    id\n    name\n    width\n    height\n    origin {\n      x\n      y\n    }\n    metersPerPixel\n    rotation\n    robot {\n      x\n      y\n      angle\n    }\n    dock {\n      x\n      y\n      angle\n    }\n    layers {\n      kind\n      roomId\n      path\n    }\n    rooms {\n      id\n      name\n      x\n      y\n      area\n    }\n    areas {\n      kind\n      points {\n        x\n        y\n      }\n    }\n    walls {\n      x\n      y\n    }\n    path {\n      x\n      y\n    }\n  }\n": typeof types.CleaningMapFieldsFragmentDoc,
    "\n  fragment CleaningRobotFields on CleaningDevice {\n    id: deviceId\n    deviceId\n    supported\n    controls {\n      action\n      enabled\n    }\n    model\n    modelId\n    manufacturer\n    status\n    battery\n    suction\n    water\n    elapsedMinutes\n    cleanedArea\n    progress\n    estimatedProgress\n    updatedAt\n    consumables {\n      name\n      percent\n      resettable\n    }\n    error\n    activeMapId\n    liveAt\n    mapError\n    maps {\n      id\n      name\n      revision\n    }\n    roomLinks {\n      mapId\n      mapRevision\n      revision\n      links {\n        roomId\n        areaId\n      }\n    }\n    activeTask {\n      ...CleaningTaskFields\n    }\n  }\n": typeof types.CleaningRobotFieldsFragmentDoc,
    "\n  query CleaningStore {\n    cleaningDevices {\n      ...CleaningRobotFields\n    }\n  }\n": typeof types.CleaningStoreDocument,
    "\n  subscription CleaningStoreChanged {\n    cleaningChanged\n  }\n": typeof types.CleaningStoreChangedDocument,
    "\n  mutation CleaningControl($deviceId: ID!, $action: CleaningAction!) {\n    controlCleaning(deviceId: $deviceId, action: $action)\n  }\n": typeof types.CleaningControlDocument,
    "\n  mutation CleaningPrepare($input: CleaningSelectionInput!) {\n    prepareCleaning(input: $input) {\n      scope\n      deviceId\n      mapId\n      roomIds\n      areaIds\n      revision\n      options {\n        suction\n        water\n        repeats\n      }\n    }\n  }\n": typeof types.CleaningPrepareDocument,
    "\n  mutation CleaningStart($input: StartCleaningInput!) {\n    startCleaning(input: $input) {\n      ...CleaningTaskFields\n    }\n  }\n": typeof types.CleaningStartDocument,
    "\n  query CleaningDetails($id: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n  }\n": typeof types.CleaningDetailsDocument,
    "\n  query CleaningHistory($id: ID!, $before: String, $limit: Int!) {\n    cleaningHistory(deviceId: $id, before: $before, limit: $limit) {\n      ...CleaningTaskFields\n    }\n  }\n": typeof types.CleaningHistoryDocument,
    "\n  fragment CleaningCalibrationFields on CleaningCalibration {\n    mapRotation\n    enabled\n    revision\n    valid\n    mapRevision\n    floorplanRevision\n    deviceId\n    mapId\n    floorplanId\n    anchors {\n      robot {\n        x\n        y\n      }\n      hive {\n        x\n        y\n      }\n    }\n    transform {\n      a\n      b\n      x\n      y\n    }\n  }\n": typeof types.CleaningCalibrationFieldsFragmentDoc,
    "\n  query CleaningMapView($id: ID!, $mapId: ID!, $floorplanId: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n    cleaningCalibration(deviceId: $id, mapId: $mapId, floorplanId: $floorplanId) {\n      ...CleaningCalibrationFields\n    }\n  }\n": typeof types.CleaningMapViewDocument,
    "\n  query DevicesInit {\n    devices {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": typeof types.DevicesInitDocument,
    "\n  subscription DeviceStoreStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": typeof types.DeviceStoreStateChangedDocument,
    "\n  subscription DeviceStoreAttributesChanged {\n    deviceAttributesChanged {\n      deviceId\n      values {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": typeof types.DeviceStoreAttributesChangedDocument,
    "\n  subscription DeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n": typeof types.DeviceAvailabilityChangedDocument,
    "\n  subscription DeviceAdded {\n    deviceAdded {\n      revision\n      id\n      name\n      friendlyName\n      seen\n      disabled\n      detached\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": typeof types.DeviceAddedDocument,
    "\n  subscription DeviceRemoved {\n    deviceRemoved\n  }\n": typeof types.DeviceRemovedDocument,
    "\n  subscription DeviceStoreUpdated {\n    deviceUpdated {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": typeof types.DeviceStoreUpdatedDocument,
    "\n  fragment EffectFields on Effect {\n    revision\n    id\n    name\n    source\n    icon\n    kind\n    nativeName\n    pattern {\n      stops {\n        position\n        color\n        brightness\n      }\n      motion\n      arrangement\n      angle\n      reverse\n      mirror\n      repeat\n      speed\n      width\n      brightness\n    }\n    loop\n    durationMs\n    requiredCapabilities\n    tracks {\n      id\n      clips {\n        id\n        config {\n          nativeEffect {\n            name\n          }\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": typeof types.EffectFieldsFragmentDoc,
    "\n  query EffectsStore {\n    effects {\n      ...EffectFields\n    }\n  }\n": typeof types.EffectsStoreDocument,
    "\n  mutation EffectsStoreCreate($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      ...EffectFields\n    }\n  }\n": typeof types.EffectsStoreCreateDocument,
    "\n  mutation EffectsStoreUpdate($input: UpdateEffectInput!) {\n    updateEffect(input: $input) {\n      revision\n      ...EffectFields\n    }\n  }\n": typeof types.EffectsStoreUpdateDocument,
    "\n  mutation EffectsStoreDelete($id: ID!) {\n    deleteEffect(id: $id)\n  }\n": typeof types.EffectsStoreDeleteDocument,
    "\n  mutation EffectsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteEffects(ids: $ids)\n  }\n": typeof types.EffectsStoreBatchDeleteDocument,
    "\n  query DeviceEffectOptions {\n    nativeEffectOptions {\n      name\n      displayName\n      source\n      eligibleDeviceIds\n      confirmedDeviceCount\n      untestedDeviceCount\n      unsupportedDeviceCount\n    }\n  }\n": typeof types.DeviceEffectOptionsDocument,
    "\n  subscription DeviceEffectSupportChanged {\n    nativeEffectSupportChanged\n  }\n": typeof types.DeviceEffectSupportChangedDocument,
    "\n  fragment FloorplanFields on Floorplan {\n    revision\n    id\n    name\n    vertices {\n      id\n      x\n      y\n    }\n    walls {\n      id\n      vertexA\n      vertexB\n      thickness\n      curveX\n      curveY\n    }\n    openings {\n      id\n      wallId\n      t\n      width\n      kind\n    }\n    doorBindings {\n      openingId\n      deviceId\n      hingeSide\n      swingSide\n    }\n    rooms {\n      id\n      name\n      roomId\n      vertexIds\n    }\n    placements {\n      path {\n        x\n        y\n      }\n      memberType\n      memberId\n      x\n      y\n    }\n    furniture {\n      id\n      kind\n      x\n      y\n      width\n      height\n      rotation\n      occluder\n    }\n  }\n": typeof types.FloorplanFieldsFragmentDoc,
    "\n  query FloorplanStore {\n    floorplan {\n      ...FloorplanFields\n    }\n  }\n": typeof types.FloorplanStoreDocument,
    "\n  mutation FloorplanStoreUpdate($input: UpdateFloorplanInput!) {\n    updateFloorplan(input: $input) {\n      ...FloorplanFields\n    }\n  }\n": typeof types.FloorplanStoreUpdateDocument,
    "\n  fragment GroupFields on Group {\n    revision\n    id\n    name\n    friendlyName\n    source\n    removed\n    icon\n    tags\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": typeof types.GroupFieldsFragmentDoc,
    "\n  query GroupsStore {\n    groups {\n      ...GroupFields\n    }\n  }\n": typeof types.GroupsStoreDocument,
    "\n  subscription GroupsStoreChanged {\n    groupsChanged\n  }\n": typeof types.GroupsStoreChangedDocument,
    "\n  mutation GroupsStoreCreate($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      ...GroupFields\n    }\n  }\n": typeof types.GroupsStoreCreateDocument,
    "\n  mutation GroupsStoreUpdate($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      ...GroupFields\n    }\n  }\n": typeof types.GroupsStoreUpdateDocument,
    "\n  mutation GroupsStoreDelete($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": typeof types.GroupsStoreDeleteDocument,
    "\n  mutation GroupsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteGroups(ids: $ids)\n  }\n": typeof types.GroupsStoreBatchDeleteDocument,
    "\n  mutation GroupsStoreAddMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      ...GroupFields\n    }\n  }\n": typeof types.GroupsStoreAddMemberDocument,
    "\n  mutation GroupsStoreRemoveMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      ...GroupFields\n    }\n  }\n": typeof types.GroupsStoreRemoveMemberDocument,
    "\n  subscription IntegrationConnections {\n    integrationConnections {\n      provider\n      phase\n      failure\n      canRetry\n    }\n  }\n": typeof types.IntegrationConnectionsDocument,
    "\n  query DashboardLocalizedNamesBootstrap {\n    dashboardLocalization {\n      localizedNameSets {\n        revision\n        entityType\n        entityId\n        sourceLanguage\n        translations {\n          language\n          value\n        }\n      }\n      defaultContentLanguage\n      translateStandardRoomNames\n    }\n  }\n": typeof types.DashboardLocalizedNamesBootstrapDocument,
    "\n  mutation UpdateLocalizedNameSet($input: LocalizedNameSetInput!) {\n    updateLocalizedNameSet(input: $input) {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n  }\n": typeof types.UpdateLocalizedNameSetDocument,
    "\n  query MaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n      currentValue\n      targetValue\n      value\n      context\n      actionUrl\n      canComplete\n      device {\n        id\n        name\n        friendlyName\n        icon\n        type\n        available\n        disabled\n        detached\n        roles {\n          contact\n        }\n      }\n    }\n  }\n": typeof types.MaintenanceTasksDocument,
    "\n  mutation CompleteMaintenanceTasks($ids: [ID!]!) {\n    completeMaintenanceTasks(ids: $ids) {\n      acceptedIds\n      skippedIds\n      failedIds\n    }\n  }\n": typeof types.CompleteMaintenanceTasksDocument,
    "\n  subscription MaintenanceChanged {\n    maintenanceChanged\n  }\n": typeof types.MaintenanceChangedDocument,
    "\n  fragment RoomFields on Room {\n    revision\n    id\n    name\n    icon\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": typeof types.RoomFieldsFragmentDoc,
    "\n  query RoomsStore {\n    rooms {\n      ...RoomFields\n    }\n  }\n": typeof types.RoomsStoreDocument,
    "\n  mutation RoomsStoreCreate($input: CreateRoomInput!) {\n    createRoom(input: $input) {\n      ...RoomFields\n    }\n  }\n": typeof types.RoomsStoreCreateDocument,
    "\n  mutation RoomsStoreUpdate($id: ID!, $input: UpdateRoomInput!) {\n    updateRoom(id: $id, input: $input) {\n      ...RoomFields\n    }\n  }\n": typeof types.RoomsStoreUpdateDocument,
    "\n  mutation RoomsStoreDelete($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": typeof types.RoomsStoreDeleteDocument,
    "\n  mutation RoomsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteRooms(ids: $ids)\n  }\n": typeof types.RoomsStoreBatchDeleteDocument,
    "\n  mutation RoomsStoreAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      ...RoomFields\n    }\n  }\n": typeof types.RoomsStoreAddMemberDocument,
    "\n  mutation RoomsStoreRemoveMember($id: ID!) {\n    removeRoomMember(id: $id) {\n      ...RoomFields\n    }\n  }\n": typeof types.RoomsStoreRemoveMemberDocument,
    "\n  fragment SceneFields on Scene {\n    incomplete\n    revision\n    id\n    name\n    icon\n    rooms {\n      id\n      name\n      icon\n    }\n    targets {\n      id\n      targetType\n      targetId\n      name\n      target {\n        ... on Device {\n          id\n          deviceName: name\n          friendlyName\n          type\n        }\n        ... on Group {\n          id\n          groupName: name\n          friendlyName\n          icon\n          removed\n        }\n        ... on Room {\n          id\n          name\n          icon\n        }\n      }\n      expression {\n        connector\n        subject\n        op\n        values\n      }\n    }\n    lighting {\n      patternId\n      dynamicSource {\n        domain\n        sourceKind\n        presetId\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n      overrides {\n        deviceId\n        kind\n        state {\n          zones {\n            hue\n            saturation\n            brightness\n            kelvin\n          }\n          on\n          brightness\n          colorTemp\n          color {\n            r\n            g\n            b\n            x\n            y\n          }\n          transition\n          targetTemperature\n          hvacMode\n          fanMode\n          swing\n        }\n        effectId\n        nativeEffectName\n      }\n    }\n    supportingStates {\n      deviceId\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n    preview {\n      width\n      height\n      pixels {\n        r\n        g\n        b\n      }\n      swatches {\n        x\n        y\n        color {\n          r\n          g\n          b\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n    activatedAt\n  }\n": typeof types.SceneFieldsFragmentDoc,
    "\n  query ScenesStore {\n    scenes {\n      ...SceneFields\n    }\n  }\n": typeof types.ScenesStoreDocument,
    "\n  mutation ScenesStoreCreate($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      ...SceneFields\n    }\n  }\n": typeof types.ScenesStoreCreateDocument,
    "\n  mutation ScenesStoreUpdate($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      application {\n        success\n      }\n      ...SceneFields\n    }\n  }\n": typeof types.ScenesStoreUpdateDocument,
    "\n  mutation ScenesStoreDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n": typeof types.ScenesStoreDeleteDocument,
    "\n  mutation ScenesStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteScenes(ids: $ids)\n  }\n": typeof types.ScenesStoreBatchDeleteDocument,
    "\n  mutation ScenesStoreApply($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n": typeof types.ScenesStoreApplyDocument,
    "\n  mutation ScenesStoreStop($sceneId: ID!) {\n    deactivateScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n": typeof types.ScenesStoreStopDocument,
    "\n  subscription ScenesStoreActiveChanged {\n    sceneActiveChanged {\n      sceneId\n      activatedAt\n    }\n  }\n": typeof types.ScenesStoreActiveChangedDocument,
    "\n  query StateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n": typeof types.StateHistoryDocument,
    "\n  query AggregatedStateHistory($filter: AggregatedStateHistoryFilter!) {\n    aggregatedStateHistory(filter: $filter) {\n      field\n      points {\n        at\n        value\n      }\n    }\n  }\n": typeof types.AggregatedStateHistoryDocument,
    "\n  query VibeCatalog {\n    vibePresets {\n      id\n      category\n      domain\n      seed\n      brightness\n      movement\n      cycleSeconds\n      preview {\n        width\n        height\n        pixels {\n          r\n          g\n          b\n        }\n        swatches {\n          x\n          y\n          color {\n            r\n            g\n            b\n          }\n        }\n      }\n    }\n  }\n": typeof types.VibeCatalogDocument,
    "\n  fragment WebhookEndpointFields on WebhookEndpoint {\n    revision\n    id\n    name\n    enabled\n    rateLimitCount\n    rateLimitWindowMs\n    createdAt\n    updatedAt\n    lastDeliveryAt\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": typeof types.WebhookEndpointFieldsFragmentDoc,
    "\n  query WebhookEndpointsStore {\n    webhookEndpoints {\n      ...WebhookEndpointFields\n    }\n  }\n": typeof types.WebhookEndpointsStoreDocument,
    "\n  mutation WebhookEndpointsStoreCreate($input: CreateWebhookEndpointInput!) {\n    createWebhookEndpoint(input: $input) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n": typeof types.WebhookEndpointsStoreCreateDocument,
    "\n  mutation WebhookEndpointsStoreUpdate($id: ID!, $input: UpdateWebhookEndpointInput!) {\n    updateWebhookEndpoint(id: $id, input: $input) {\n      ...WebhookEndpointFields\n    }\n  }\n": typeof types.WebhookEndpointsStoreUpdateDocument,
    "\n  mutation WebhookEndpointsStoreRotate($id: ID!) {\n    rotateWebhookEndpointSecret(id: $id) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n": typeof types.WebhookEndpointsStoreRotateDocument,
    "\n  mutation WebhookEndpointsStoreDelete($id: ID!) {\n    deleteWebhookEndpoint(id: $id)\n  }\n": typeof types.WebhookEndpointsStoreDeleteDocument,
    "\n  mutation WebhookEndpointsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteWebhookEndpoints(ids: $ids)\n  }\n": typeof types.WebhookEndpointsStoreBatchDeleteDocument,
    "\n  subscription WebhookEndpointsStoreDeliveryRecorded {\n    webhookDeliveryRecorded {\n      id\n      endpointId\n      receivedAt\n    }\n  }\n": typeof types.WebhookEndpointsStoreDeliveryRecordedDocument,
    "\n    query LayoutCurrentGuest {\n      currentGuest {\n        id\n        language\n      }\n    }\n  ": typeof types.LayoutCurrentGuestDocument,
    "\n    mutation LayoutGuestAutoLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          language\n        }\n      }\n    }\n  ": typeof types.LayoutGuestAutoLoginDocument,
    "\n    mutation LayoutUpdateCurrentGuestLanguage($language: Language!) {\n      updateCurrentGuestLanguage(language: $language) {\n        id\n        language\n      }\n    }\n  ": typeof types.LayoutUpdateCurrentGuestLanguageDocument,
    "\n    query AuditHistory($filter: AuditFilter, $before: String) {\n      audit(filter: $filter, before: $before, limit: 50) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  ": typeof types.AuditHistoryDocument,
    "\n    subscription AuditLive($filter: AuditFilter, $after: String!) {\n      auditStream(filter: $filter, after: $after) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  ": typeof types.AuditLiveDocument,
    "\n    mutation AutomationEditUpdate($id: ID!, $input: UpdateAutomationInput!) {\n      updateAutomation(id: $id, input: $input) {\n        application {\n          success\n        }\n        revision\n        id\n        name\n        icon\n        enabled\n        validation {\n          valid\n          issues {\n            code\n            path\n            nodeId\n            severity\n            message\n          }\n        }\n        definitions\n        nodes {\n          id\n          type\n          config {\n            ...AutomationConfigFields\n          }\n          positionX\n          positionY\n          runtimeState\n          pendingUntil\n        }\n        edges {\n          fromNodeId\n          toNodeId\n        }\n      }\n    }\n  ": typeof types.AutomationEditUpdateDocument,
    "\n    mutation AutomationEditFireTrigger($automationId: ID!, $nodeId: ID!) {\n      fireAutomationTrigger(automationId: $automationId, nodeId: $nodeId)\n    }\n  ": typeof types.AutomationEditFireTriggerDocument,
    "\n    query AutomationEditEffects {\n      effects {\n        id\n        name\n      }\n      nativeEffectOptions {\n        name\n        displayName\n      }\n    }\n  ": typeof types.AutomationEditEffectsDocument,
    "\n    query AutomationEditGroupReference($id: ID!) {\n      group(id: $id) {\n        id\n        name\n        friendlyName\n        source\n        removed\n        members {\n          id\n          memberType\n          memberId\n        }\n      }\n    }\n  ": typeof types.AutomationEditGroupReferenceDocument,
    "\n    subscription AutomationEditNodeActivated($automationId: ID) {\n      automationNodeActivated(automationId: $automationId) {\n        automationId\n        nodeId\n        active\n        pendingUntil\n      }\n    }\n  ": typeof types.AutomationEditNodeActivatedDocument,
    "\n    mutation completeFirstPasswordChange($newPassword: String!) {\n      completeFirstPasswordChange(newPassword: $newPassword)\n    }\n  ": typeof types.CompleteFirstPasswordChangeDocument,
    "\n    mutation SetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  ": typeof types.SetDeviceStateDocument,
    "\n    mutation DeviceDetailSetConfiguration(\n      $deviceId: ID!\n      $settings: [DeviceAttributeValueInput!]!\n    ) {\n      setDeviceConfiguration(deviceId: $deviceId, settings: $settings)\n    }\n  ": typeof types.DeviceDetailSetConfigurationDocument,
    "\n    mutation DeviceDetailUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  ": typeof types.DeviceDetailUpdateDeviceDocument,
    "\n    query DeviceDetail($id: ID!) {\n      zigbee2MqttConfig {\n        frontendUrl\n      }\n      device(id: $id) {\n        revision\n        id\n        source\n        image {\n          version\n        }\n        zigbee2Mqtt {\n          networkType\n          ieeeAddress\n          addressVendor\n          networkAddress\n          supported\n          interviewState\n          interviewCompleted\n          interviewing\n          description\n          manufacturer\n          modelId\n          powerSource\n          softwareBuildId\n          dateCode\n          definitionUrl\n          definition {\n            model\n            vendor\n            description\n            source\n            icon\n            supportsOta\n          }\n          ota {\n            state\n            installedVersion\n            latestVersion\n            progress\n          }\n          bridgeInfo {\n            adapterType\n            firmwareVersion\n            channel\n            panId\n            extendedPanId\n            zigbee2MqttVersion\n            zigbee2MqttCommit\n            zigbeeHerdsmanVersion\n            zigbeeHerdsmanConvertersVersion\n          }\n        }\n      }\n    }\n  ": typeof types.DeviceDetailDocument,
    "\n    query DeviceZigbeeDocumentation($id: ID!) {\n      device(id: $id) {\n        zigbee2Mqtt {\n          documentation {\n            sourceUrl\n            lastCheckedAt\n            model\n            vendor\n            description\n            exposes\n            batteryType\n          }\n        }\n      }\n    }\n  ": typeof types.DeviceZigbeeDocumentationDocument,
    "\n    mutation EffectEditUpdate($input: UpdateEffectInput!) {\n      updateEffect(input: $input) {\n        revision\n        id\n        name\n        icon\n        loop\n        durationMs\n        requiredCapabilities\n        pattern {\n          stops {\n            position\n            color\n            brightness\n          }\n          motion\n          arrangement\n          angle\n          reverse\n          mirror\n          repeat\n          speed\n          width\n          brightness\n        }\n        tracks {\n          id\n          index\n          name\n          clips {\n            id\n            startMs\n            transitionMinMs\n            transitionMaxMs\n            kind\n            config {\n              ...EffectClipConfigFields\n            }\n          }\n        }\n      }\n    }\n  ": typeof types.EffectEditUpdateDocument,
    "\n    query IntegrationsPage {\n      integrations {\n        provider\n        name\n        configured\n        deviceCount\n        connection {\n          provider\n          phase\n          failure\n          canRetry\n        }\n      }\n    }\n  ": typeof types.IntegrationsPageDocument,
    "\n    mutation DeleteIntegration($provider: String!) {\n      deleteIntegration(provider: $provider)\n    }\n  ": typeof types.DeleteIntegrationDocument,
    "\n    query ClaudeIntegrationConfig {\n      managedCredentials {\n        claudeToken\n      }\n      claudeConfig {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  ": typeof types.ClaudeIntegrationConfigDocument,
    "\n    mutation ClaudeIntegrationSave($input: ClaudeConfigInput!, $expectedRevision: Int!) {\n      updateClaudeConfig(input: $input, expectedRevision: $expectedRevision) {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  ": typeof types.ClaudeIntegrationSaveDocument,
    "\n    mutation ClaudeIntegrationTest($input: ClaudeConfigInput!) {\n      testClaudeConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": typeof types.ClaudeIntegrationTestDocument,
    "\n    mutation ClaudeIntegrationModels($token: String!) {\n      discoverClaudeModels(token: $token) {\n        id\n        name\n        resolvedModel\n      }\n    }\n  ": typeof types.ClaudeIntegrationModelsDocument,
    "\n    query DreameSettings {\n      managedCredentials {\n        dreamePassword\n      }\n      dreameConfig {\n        revision\n        email\n        password\n        region\n        enabled\n      }\n    }\n  ": typeof types.DreameSettingsDocument,
    "\n    mutation DreameSettingsSave($input: DreameConfigInput!, $expectedRevision: Int!) {\n      updateDreameConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          email\n          password\n          region\n          enabled\n        }\n      }\n    }\n  ": typeof types.DreameSettingsSaveDocument,
    "\n    mutation DreameSettingsTest($input: DreameConfigInput!) {\n      testDreameConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": typeof types.DreameSettingsTestDocument,
    "\n    mutation DreameSettingsDiagnostics {\n      readDreameDiagnostics {\n        authenticated\n        completedAt\n        reads {\n          name\n          json\n          error\n        }\n        devices {\n          id\n          name\n          model\n          reads {\n            name\n            json\n            error\n          }\n          properties {\n            name\n            siid\n            piid\n            value\n            code\n          }\n          maps {\n            ...CleaningMapFields\n          }\n        }\n      }\n    }\n  ": typeof types.DreameSettingsDiagnosticsDocument,
    "\n    mutation CleaningOverlaySave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        revision\n        enabled\n      }\n    }\n  ": typeof types.CleaningOverlaySaveDocument,
    "\n    mutation CleaningAlignmentSave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        ...CleaningCalibrationFields\n      }\n    }\n  ": typeof types.CleaningAlignmentSaveDocument,
    "\n    mutation CleaningRoomLinksSave($input: CleaningRoomLinksInput!) {\n      updateCleaningRoomLinks(input: $input) {\n        mapId\n        mapRevision\n        revision\n        links {\n          roomId\n          areaId\n        }\n      }\n    }\n  ": typeof types.CleaningRoomLinksSaveDocument,
    "\n        query LifxSettings {\n          lifxConfig {\n            revision\n            enabled\n            addresses\n          }\n        }\n      ": typeof types.LifxSettingsDocument,
    "\n              mutation LifxScan {\n                refreshLifx\n              }\n            ": typeof types.LifxScanDocument,
    "\n          mutation SaveLifx($enabled: Boolean!, $addresses: [String!]!, $expectedRevision: Int!) {\n            updateLifxConfig(\n              expectedRevision: $expectedRevision\n              enabled: $enabled\n              addresses: $addresses\n            ) {\n              revision\n              enabled\n              addresses\n            }\n          }\n        ": typeof types.SaveLifxDocument,
    "\n    query TuyaConfigPage {\n      managedCredentials {\n        tuyaAccessSecret\n      }\n      tuyaConfig {\n        revision\n        accessId\n        accessSecret\n        region\n        enabled\n      }\n    }\n  ": typeof types.TuyaConfigPageDocument,
    "\n    mutation UpdateTuyaConfig($input: TuyaConfigInput!, $expectedRevision: Int!) {\n      updateTuyaConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          accessId\n          accessSecret\n          region\n          enabled\n        }\n      }\n    }\n  ": typeof types.UpdateTuyaConfigDocument,
    "\n    mutation TestTuyaConnection($input: TuyaConfigInput!) {\n      testTuyaConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": typeof types.TestTuyaConnectionDocument,
    "\n    mutation SyncTuyaDevices {\n      syncTuyaDevices {\n        id\n      }\n    }\n  ": typeof types.SyncTuyaDevicesDocument,
    "\n    query Zigbee2MqttConfigPage {\n      managedCredentials {\n        mqttPassword\n      }\n      zigbee2MqttConfig {\n        revision\n        broker\n        brokerIp\n        frontendUrl\n        username\n        password\n        transport\n        enabled\n        scanScheduleEnabled\n        scanHour\n        scanMinute\n        scanStartedAt\n        interactiveCommandsPerSecond\n        continuousCommandsPerSecond\n      }\n    }\n  ": typeof types.Zigbee2MqttConfigPageDocument,
    "\n    mutation UpdateZigbee2MqttConfig($input: Zigbee2MqttConfigInput!, $expectedRevision: Int!) {\n      updateZigbee2MqttConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          broker\n          brokerIp\n          frontendUrl\n          username\n          password\n          transport\n          enabled\n          scanScheduleEnabled\n          scanHour\n          scanMinute\n          scanStartedAt\n          interactiveCommandsPerSecond\n          continuousCommandsPerSecond\n        }\n      }\n    }\n  ": typeof types.UpdateZigbee2MqttConfigDocument,
    "\n    mutation TestZigbee2MqttConnection($input: Zigbee2MqttConfigInput!) {\n      testZigbee2MqttConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": typeof types.TestZigbee2MqttConnectionDocument,
    "\n    mutation ScanZigbee2MqttNetwork {\n      scanZigbee2MqttNetwork\n    }\n  ": typeof types.ScanZigbee2MqttNetworkDocument,
    "\n    query Zigbee2MqttScanState {\n      zigbee2MqttConfig {\n        revision\n        scanStartedAt\n      }\n      networkTopologies {\n        provider\n        scannedAt\n      }\n    }\n  ": typeof types.Zigbee2MqttScanStateDocument,
    "\n    subscription Zigbee2MqttScanUpdates($provider: String) {\n      networkTopologyUpdated(provider: $provider) {\n        provider\n        scannedAt\n        nodeCount\n        linkCount\n      }\n    }\n  ": typeof types.Zigbee2MqttScanUpdatesDocument,
    "\n    mutation DiscoverMqttBrokers {\n      discoverMqttBrokers {\n        available\n        brokers {\n          name\n          host\n          address\n          port\n          transport\n        }\n      }\n    }\n  ": typeof types.DiscoverMqttBrokersDocument,
    "\n    fragment SignedIn on AuthPayload {\n      token\n      user {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  ": typeof types.SignedInFragmentDoc,
    "\n    mutation login($input: LoginInput!) {\n      login(input: $input) {\n        ...SignedIn\n      }\n    }\n  ": typeof types.LoginDocument,
    "\n    mutation FinishPasskeyLogin($response: PasskeyResponseInput!) {\n      finishPasskeyLogin(response: $response) {\n        ...SignedIn\n      }\n    }\n  ": typeof types.FinishPasskeyLoginDocument,
    "\n    mutation GuestLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          name\n          language\n          expiresAt\n        }\n      }\n    }\n  ": typeof types.GuestLoginDocument,
    "\n    query Logs($limit: Int) {\n      logs(limit: $limit) {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  ": typeof types.LogsDocument,
    "\n    subscription LogStream {\n      logStream {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  ": typeof types.LogStreamDocument,
    "\n    mutation ProfileUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n      updateCurrentUser(input: $input) {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  ": typeof types.ProfileUpdateCurrentUserDocument,
    "\n    mutation ProfileChangePassword($input: ChangePasswordInput!) {\n      changePassword(input: $input)\n    }\n  ": typeof types.ProfileChangePasswordDocument,
    "\n    mutation ProfileForceLogoutAll {\n      forceLogoutAllSessions\n    }\n  ": typeof types.ProfileForceLogoutAllDocument,
    "\n    query SceneEditorEffects {\n      effects {\n        id\n        name\n        icon\n        kind\n        nativeName\n        loop\n        requiredCapabilities\n      }\n    }\n  ": typeof types.SceneEditorEffectsDocument,
    "\n    query Settings {\n      settings {\n        revision\n        key\n        value\n      }\n    }\n  ": typeof types.SettingsDocument,
    "\n    mutation UpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n      updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n        revision\n        application {\n          success\n        }\n        key\n        value\n      }\n    }\n  ": typeof types.UpdateSettingDocument,
    "\n    mutation createInitialUser($input: CreateInitialUserInput!) {\n      createInitialUser(input: $input) {\n        token\n        user {\n          id\n          username\n          name\n        }\n      }\n    }\n  ": typeof types.CreateInitialUserDocument,
    "\n    query AccountsList {\n      users {\n        id\n        username\n        name\n        avatarPath\n      }\n      guests {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  ": typeof types.AccountsListDocument,
    "\n    mutation UsersCreate($input: CreateUserInput!) {\n      createUser(input: $input) {\n        id\n        username\n        name\n        avatarPath\n      }\n    }\n  ": typeof types.UsersCreateDocument,
    "\n    mutation UsersDelete($id: ID!) {\n      deleteUser(id: $id)\n    }\n  ": typeof types.UsersDeleteDocument,
    "\n    mutation UsersBatchDelete($ids: [ID!]!) {\n      batchDeleteUsers(ids: $ids)\n    }\n  ": typeof types.UsersBatchDeleteDocument,
    "\n    mutation UsersResetPassword($id: ID!, $newPassword: String!) {\n      resetUserPassword(id: $id, newPassword: $newPassword)\n    }\n  ": typeof types.UsersResetPasswordDocument,
    "\n    mutation GuestsCreate($input: CreateGuestInput!) {\n      createGuest(input: $input) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  ": typeof types.GuestsCreateDocument,
    "\n    mutation GuestsExtend($id: ID!, $durationMinutes: Int!) {\n      extendGuest(id: $id, durationMinutes: $durationMinutes) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  ": typeof types.GuestsExtendDocument,
    "\n    mutation GuestsDelete($id: ID!) {\n      deleteGuest(id: $id)\n    }\n  ": typeof types.GuestsDeleteDocument,
    "\n    mutation GuestsBatchDelete($ids: [ID!]!) {\n      batchDeleteGuests(ids: $ids)\n    }\n  ": typeof types.GuestsBatchDeleteDocument,
    "\n    query WebhookDetailDeliveries($endpointId: ID!, $limit: Int) {\n      webhookDeliveries(endpointId: $endpointId, limit: $limit) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  ": typeof types.WebhookDetailDeliveriesDocument,
    "\n    subscription WebhookDetailDeliveryRecorded($endpointId: ID) {\n      webhookDeliveryRecorded(endpointId: $endpointId) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  ": typeof types.WebhookDetailDeliveryRecordedDocument,
};
const documents: Documents = {
    "\n  mutation BrowserAutomationEditorCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n    }\n  }\n": types.BrowserAutomationEditorCreateDocument,
    "\n  query BrowserAutomationEditorConfig($id: ID!) {\n    automation(id: $id) {\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n    }\n  }\n": types.BrowserAutomationEditorConfigDocument,
    "\n  mutation BrowserAutomationEditorDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n": types.BrowserAutomationEditorDeleteDocument,
    "\n  mutation BrowserAutomationEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n": types.BrowserAutomationEditorSetLanguageDocument,
    "\n  query E2EAutomationsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n": types.E2EAutomationsDevicesDocument,
    "\n  mutation E2ECreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": types.E2ECreateAutomationDocument,
    "\n  query E2EAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": types.E2EAutomationDocument,
    "\n  query E2EAutomations {\n    automations {\n      id\n      name\n      enabled\n    }\n  }\n": types.E2EAutomationsDocument,
    "\n  mutation E2EUpdateAutomation($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": types.E2EUpdateAutomationDocument,
    "\n  mutation E2EToggleAutomation($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      id\n      enabled\n    }\n  }\n": types.E2EToggleAutomationDocument,
    "\n  mutation E2EDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n": types.E2EDeleteAutomationDocument,
    "\n  mutation E2EAutomationsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n": types.E2EAutomationsCreateGroupDocument,
    "\n  mutation E2EAutomationsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": types.E2EAutomationsAddGroupMemberDocument,
    "\n  mutation E2EAutomationsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": types.E2EAutomationsDeleteGroupDocument,
    "\n  mutation DashboardBrowserCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n": types.DashboardBrowserCreateRoomDocument,
    "\n  mutation DashboardBrowserAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n": types.DashboardBrowserAddMemberDocument,
    "\n  mutation DashboardBrowserCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n": types.DashboardBrowserCreateSceneDocument,
    "\n  mutation DashboardBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": types.DashboardBrowserDeleteRoomDocument,
    "\n  mutation DashboardBrowserDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": types.DashboardBrowserDeleteSceneDocument,
    "\n  query E2EDevicesList {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": types.E2EDevicesListDocument,
    "\n  query E2EDevice($id: ID!) {\n    device(id: $id) {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": types.E2EDeviceDocument,
    "\n  query E2EZigbeeDeviceMetadata($id: ID!) {\n    device(id: $id) {\n      image {\n        version\n      }\n      zigbee2Mqtt {\n        ieeeAddress\n        networkAddress\n        supported\n        softwareBuildId\n        definitionUrl\n        definition {\n          model\n          vendor\n          description\n          supportsOta\n        }\n        ota {\n          state\n          installedVersion\n          latestVersion\n          progress\n        }\n        bridgeInfo {\n          adapterType\n          firmwareVersion\n          channel\n          panId\n          extendedPanId\n          zigbee2MqttVersion\n          zigbee2MqttCommit\n          zigbeeHerdsmanVersion\n          zigbeeHerdsmanConvertersVersion\n        }\n      }\n    }\n  }\n": types.E2EZigbeeDeviceMetadataDocument,
    "\n  mutation E2ESetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n    setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n  }\n": types.E2ESetDeviceStateDocument,
    "\n  mutation E2EUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n": types.E2EUpdateDeviceDocument,
    "\n  subscription E2EDevicesDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n      }\n    }\n  }\n": types.E2EDevicesDeviceStateChangedDocument,
    "\n  mutation BrowserEditorCreateEffect($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      id\n    }\n  }\n": types.BrowserEditorCreateEffectDocument,
    "\n  mutation BrowserEditorDeleteEffect($id: ID!) {\n    deleteEffect(id: $id)\n  }\n": types.BrowserEditorDeleteEffectDocument,
    "\n  mutation BrowserEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n": types.BrowserEditorSetLanguageDocument,
    "\n  query E2EErrorsScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n    }\n  }\n": types.E2EErrorsSceneDocument,
    "\n  query E2EErrorsAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n    }\n  }\n": types.E2EErrorsAutomationDocument,
    "\n  mutation E2EErrorsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": types.E2EErrorsAddGroupMemberDocument,
    "\n  mutation E2EErrorsDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": types.E2EErrorsDeleteSceneDocument,
    "\n  mutation E2EErrorsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n    }\n  }\n": types.E2EErrorsCreateGroupDocument,
    "\n  mutation E2EErrorsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": types.E2EErrorsDeleteGroupDocument,
    "\n  mutation E2ECreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n": types.E2ECreateGroupDocument,
    "\n  mutation E2EAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n      members {\n        id\n        memberType\n        memberId\n        device {\n          id\n          name\n        }\n      }\n    }\n  }\n": types.E2EAddGroupMemberDocument,
    "\n  query E2EGroup($id: ID!) {\n    group(id: $id) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n": types.E2EGroupDocument,
    "\n  mutation E2EDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": types.E2EDeleteGroupDocument,
    "\n  query E2EGroups {\n    groups {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n": types.E2EGroupsDocument,
    "\n  mutation E2EUpdateGroup($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n": types.E2EUpdateGroupDocument,
    "\n  mutation E2ERemoveGroupMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      id\n      members {\n        id\n      }\n    }\n  }\n": types.E2ERemoveGroupMemberDocument,
    "\n  query E2EGroupsDevices {\n    devices {\n      id\n      name\n    }\n  }\n": types.E2EGroupsDevicesDocument,
    "\n  mutation BrowserGuestCreate($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n    }\n  }\n": types.BrowserGuestCreateDocument,
    "\n  mutation BrowserGuestDelete($id: ID!) {\n    deleteGuest(id: $id)\n  }\n": types.BrowserGuestDeleteDocument,
    "\n  mutation E2ECreateGuest($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n      name\n      language\n      expiresAt\n      createdAt\n    }\n  }\n": types.E2ECreateGuestDocument,
    "\n  mutation E2EExtendGuest($id: ID!) {\n    extendGuest(id: $id, durationMinutes: 60) {\n      id\n      expiresAt\n    }\n  }\n": types.E2EExtendGuestDocument,
    "\n  mutation E2EDeleteGuest($id: ID!) {\n    deleteGuest(id: $id)\n  }\n": types.E2EDeleteGuestDocument,
    "\n  query LocaleBootstrapState {\n    me {\n      language\n    }\n    settings {\n      key\n      value\n    }\n    devices {\n      id\n      friendlyName\n    }\n  }\n": types.LocaleBootstrapStateDocument,
    "\n  mutation LocaleBootstrapUpdateLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n": types.LocaleBootstrapUpdateLanguageDocument,
    "\n  mutation LocaleBootstrapUpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n    updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n      key\n      value\n    }\n  }\n": types.LocaleBootstrapUpdateSettingDocument,
    "\n  mutation LocaleBootstrapCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n": types.LocaleBootstrapCreateRoomDocument,
    "\n  mutation LocaleBootstrapDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": types.LocaleBootstrapDeleteRoomDocument,
    "\n  mutation LocaleBootstrapAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n": types.LocaleBootstrapAddRoomMemberDocument,
    "\n  mutation LocaleBootstrapCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n": types.LocaleBootstrapCreateSceneDocument,
    "\n  mutation LocaleBootstrapDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": types.LocaleBootstrapDeleteSceneDocument,
    "\n  query BrowserSceneFixtures {\n    devices {\n      id\n      friendlyName\n      type\n    }\n    vibePresets {\n      id\n    }\n  }\n": types.BrowserSceneFixturesDocument,
    "\n  mutation BrowserSceneCreateStructure($room: CreateRoomInput!, $group: CreateGroupInput!) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n  }\n": types.BrowserSceneCreateStructureDocument,
    "\n  mutation BrowserSceneAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n": types.BrowserSceneAddRoomMemberDocument,
    "\n  mutation BrowserSceneAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": types.BrowserSceneAddGroupMemberDocument,
    "\n  mutation BrowserSceneDeleteFixtures($roomId: ID!, $groupId: ID!) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n  }\n": types.BrowserSceneDeleteFixturesDocument,
    "\n  mutation BrowserSceneDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n": types.BrowserSceneDeleteDocument,
    "\n  query E2EScenesDevices {\n    devices {\n      id\n      name\n      type\n    }\n  }\n": types.E2EScenesDevicesDocument,
    "\n  mutation E2ECreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": types.E2ECreateSceneDocument,
    "\n  mutation E2EApplyScene($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      id\n      name\n    }\n  }\n": types.E2EApplySceneDocument,
    "\n  query E2EScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": types.E2ESceneDocument,
    "\n  mutation E2EDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n": types.E2EDeleteSceneDocument,
    "\n  query E2EScenes {\n    scenes {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": types.E2EScenesDocument,
    "\n  mutation E2EUpdateScene($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n": types.E2EUpdateSceneDocument,
    "\n  mutation E2EScenesCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n": types.E2EScenesCreateGroupDocument,
    "\n  mutation E2EScenesAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n": types.E2EScenesAddGroupMemberDocument,
    "\n  mutation E2EScenesDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": types.E2EScenesDeleteGroupDocument,
    "\n  mutation BrowserSearchCreateFixtures(\n    $room: CreateRoomInput!\n    $group: CreateGroupInput!\n    $scene: CreateSceneInput!\n    $automation: CreateAutomationInput!\n    $effect: CreateEffectInput!\n    $alarm: RaiseAlarmInput!\n  ) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n    scene: createScene(input: $scene) {\n      id\n    }\n    automation: createAutomation(input: $automation) {\n      id\n    }\n    effect: createEffect(input: $effect) {\n      id\n    }\n    alarm: raiseAlarm(input: $alarm) {\n      id\n    }\n  }\n": types.BrowserSearchCreateFixturesDocument,
    "\n  mutation BrowserSearchDeleteFixtures(\n    $roomId: ID!\n    $groupId: ID!\n    $sceneId: ID!\n    $automationId: ID!\n    $effectId: ID!\n    $alarmId: ID!\n  ) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n    deleteScene(id: $sceneId)\n    deleteAutomation(id: $automationId) {\n      count\n    }\n    deleteEffect(id: $effectId)\n    deleteAlarm(alarmId: $alarmId)\n  }\n": types.BrowserSearchDeleteFixturesDocument,
    "\n  query BrowserSearchMaintenanceTasks {\n    maintenanceTasks {\n      kind\n    }\n  }\n": types.BrowserSearchMaintenanceTasksDocument,
    "\n  query BrowserSearchDevices {\n    devices {\n      id\n      friendlyName\n    }\n  }\n": types.BrowserSearchDevicesDocument,
    "\n  query E2EDevices {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n    }\n  }\n": types.E2EDevicesDocument,
    "\n  mutation HistoryBrowserCreateRoom {\n    createRoom(input: { name: \"History cache room\" }) {\n      id\n    }\n  }\n": types.HistoryBrowserCreateRoomDocument,
    "\n  mutation HistoryBrowserAddSensor($roomId: ID!) {\n    addRoomMember(\n      input: { roomId: $roomId, memberType: \"device\", memberId: \"0x00158d0004d5e6f7\" }\n    ) {\n      id\n    }\n  }\n": types.HistoryBrowserAddSensorDocument,
    "\n  mutation HistoryBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": types.HistoryBrowserDeleteRoomDocument,
    "\n  query E2EStateHistoryDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n": types.E2EStateHistoryDevicesDocument,
    "\n  query E2EStateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n": types.E2EStateHistoryDocument,
    "\n  subscription E2EDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": types.E2EDeviceStateChangedDocument,
    "\n  subscription E2EDeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n": types.E2EDeviceAvailabilityChangedDocument,
    "\n  subscription E2EDeviceAdded {\n    deviceAdded {\n      id\n      friendlyName\n      type\n      source\n    }\n  }\n": types.E2EDeviceAddedDocument,
    "\n  subscription E2EDeviceRemoved {\n    deviceRemoved\n  }\n": types.E2EDeviceRemovedDocument,
    "\n  subscription E2EAutomationNodeActivated($automationId: ID) {\n    automationNodeActivated(automationId: $automationId) {\n      automationId\n      nodeId\n      active\n    }\n  }\n": types.E2EAutomationNodeActivatedDocument,
    "\n  subscription E2EDeviceStateChangedFiltered($deviceId: ID) {\n    deviceStateChanged(deviceId: $deviceId) {\n      deviceId\n      state {\n        on\n        brightness\n        temperature\n        humidity\n      }\n    }\n  }\n": types.E2EDeviceStateChangedFilteredDocument,
    "\n  query E2ESubscriptionsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n": types.E2ESubscriptionsDevicesDocument,
    "\n  mutation E2ESubscriptionsCreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      nodes {\n        id\n        type\n      }\n    }\n  }\n": types.E2ESubscriptionsCreateAutomationDocument,
    "\n  mutation E2ESubscriptionsDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n": types.E2ESubscriptionsDeleteAutomationDocument,
    "\n  mutation E2ECreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      username\n      name\n      avatarPath\n      theme\n      hapticsEnabled\n    }\n  }\n": types.E2ECreateUserDocument,
    "\n  mutation E2EUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n    updateCurrentUser(input: $input) {\n      id\n      name\n      theme\n      hapticsEnabled\n    }\n  }\n": types.E2EUpdateCurrentUserDocument,
    "\n  mutation E2EDeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n": types.E2EDeleteUserDocument,
    "\n  mutation E2EResetPassword($id: ID!, $p: String!) {\n    resetUserPassword(id: $id, newPassword: $p)\n  }\n": types.E2EResetPasswordDocument,
    "\n  query E2EMe {\n    me {\n      id\n      username\n      name\n      theme\n      hapticsEnabled\n      avatarPath\n    }\n  }\n": types.E2EMeDocument,
    "\n  query E2EWebSocketRecoveryDeviceState($id: ID!) {\n    device(id: $id) {\n      state {\n        brightness\n      }\n    }\n  }\n": types.E2EWebSocketRecoveryDeviceStateDocument,
    "\n  query E2EWebSocketRecoveryLogs {\n    logs(limit: 1000) {\n      message\n      attrs\n    }\n  }\n": types.E2EWebSocketRecoveryLogsDocument,
    "\n  query E2EZigbeeMetadataReady($id: ID!) {\n    device(id: $id) {\n      zigbee2Mqtt {\n        ieeeAddress\n      }\n    }\n  }\n": types.E2EZigbeeMetadataReadyDocument,
    "\n  query E2EMaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n    }\n  }\n": types.E2EMaintenanceTasksDocument,
    "\n  query Activity($filter: ActivityFilter) {\n    activity(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n": types.ActivityDocument,
    "\n  subscription ActivityStream($filter: ActivityFilter) {\n    activityStream(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n": types.ActivityStreamDocument,
    "\n  query ActivityCatalog {\n    activityCatalog {\n      timezone\n      fields {\n        name\n        kind\n      }\n      sources {\n        kind\n        id\n        name\n        fields\n      }\n    }\n  }\n": types.ActivityCatalogDocument,
    "\n  query ActivityReport(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $cursor: String\n  ) {\n    activityReport(filter: $filter, conditions: $conditions, cursor: $cursor) {\n      answer\n      href\n      since\n      until\n      count\n      transitions\n      matchingDevices\n      activeAtEnd\n      durationSeconds\n      minimum\n      maximum\n      incomplete\n      next\n      items {\n        id\n        deviceId\n        name\n        start\n        end\n        values {\n          field\n          value\n          maximum\n        }\n        carried\n        ongoing\n      }\n    }\n  }\n": types.ActivityReportDocument,
    "\n  mutation AskActivity($question: String!, $selection: ID, $unit: String) {\n    askActivity(question: $question, selection: $selection, unit: $unit) {\n      href\n      clarification\n      choices {\n        kind\n        id\n        name\n      }\n    }\n  }\n": types.AskActivityDocument,
    "\n  mutation ChatAboutActivity(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $question: String\n    $clientId: ID!\n  ) {\n    chatAboutActivity(\n      filter: $filter\n      conditions: $conditions\n      question: $question\n      clientId: $clientId\n    ) {\n      id\n    }\n  }\n": types.ChatAboutActivityDocument,
    "\n  fragment AssistantConversationFields on AssistantConversation {\n    id\n    autoTitle\n    titleOverride\n    revision\n    updatedAt\n    forms {\n      id\n      runId\n      title\n      description\n      revision\n      fields {\n        key\n        kind\n        label\n        section\n        description\n        min\n        max\n        step\n        options\n        revision\n        value {\n          text\n          number\n          boolean\n          attachmentId\n        }\n      }\n    }\n    messages {\n      id\n      role\n      text\n      attachments {\n        id\n        name\n        mime\n      }\n      createdAt\n      runId\n    }\n    actions {\n      id\n      runId\n      status\n      title\n      description\n      buttonLabel\n      targets {\n        id\n        name\n        href\n      }\n      inputs {\n        path\n        label\n        required\n      }\n      needsConfirmation\n      result\n      hasPrivateResult\n    }\n    runs {\n      id\n      state\n      activity\n      model\n      startedAt\n      finishedAt\n    }\n  }\n": types.AssistantConversationFieldsFragmentDoc,
    "\n  query AssistantChatList {\n    assistantConversations {\n      id\n      autoTitle\n      titleOverride\n      revision\n      updatedAt\n    }\n    claudeConfig {\n      enabled\n      model\n      ready\n    }\n  }\n": types.AssistantChatListDocument,
    "\n  query AssistantChatGet($id: ID!) {\n    assistantConversation(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatGetDocument,
    "\n  subscription AssistantChatWatch($id: ID!) {\n    assistantConversationChanged(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatWatchDocument,
    "\n  mutation AssistantChatCreate {\n    createAssistantConversation {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatCreateDocument,
    "\n  mutation AssistantChatRename($id: ID!, $title: String!) {\n    renameAssistantConversation(id: $id, title: $title) {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatRenameDocument,
    "\n  mutation AssistantChatDelete($id: ID!) {\n    deleteAssistantConversation(id: $id)\n  }\n": types.AssistantChatDeleteDocument,
    "\n  mutation AssistantChatSend($input: AssistantMessageInput!) {\n    sendAssistantMessage(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatSendDocument,
    "\n  mutation AssistantChatStop($id: ID!) {\n    stopAssistantRun(conversationId: $id)\n  }\n": types.AssistantChatStopDocument,
    "\n  mutation AssistantChatRespond($input: AssistantActionResponseInput!) {\n    respondToAssistantAction(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatRespondDocument,
    "\n  subscription ApplicationChanged {\n    applicationChanged\n  }\n": types.ApplicationChangedDocument,
    "\n  query AssistantPrivateResult($conversationId: ID!, $actionId: ID!) {\n    assistantActionPrivateResult(conversationId: $conversationId, actionId: $actionId)\n  }\n": types.AssistantPrivateResultDocument,
    "\n  mutation AssistantChatUpdateField($input: AssistantFieldUpdateInput!) {\n    updateAssistantField(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n": types.AssistantChatUpdateFieldDocument,
    "\n    mutation DeleteAlarm($alarmId: ID!) {\n      deleteAlarm(alarmId: $alarmId)\n    }\n  ": types.DeleteAlarmDocument,
    "\n    mutation BatchDeleteAlarms($alarmIds: [ID!]!) {\n      batchDeleteAlarms(alarmIds: $alarmIds)\n    }\n  ": types.BatchDeleteAlarmsDocument,
    "\n    mutation DashboardApplianceCardSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  ": types.DashboardApplianceCardSetDeviceStateDocument,
    "\n    query DashboardIntegrations {\n      integrations {\n        provider\n        kind\n        configured\n      }\n    }\n  ": types.DashboardIntegrationsDocument,
    "\n    mutation DeviceActionMenuSimulate($deviceId: ID!, $action: String!) {\n      simulateDeviceAction(deviceId: $deviceId, action: $action)\n    }\n  ": types.DeviceActionMenuSimulateDocument,
    "\n    mutation DeviceRunCommand($deviceId: ID!, $capability: String!, $value: String!) {\n      runDeviceCommand(deviceId: $deviceId, capability: $capability, value: $value)\n    }\n  ": types.DeviceRunCommandDocument,
    "\n    mutation DeviceTableSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  ": types.DeviceTableSetDeviceStateDocument,
    "\n    mutation UpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  ": types.UpdateDeviceDocument,
    "\n    mutation MarkDevicesSeen($ids: [ID!]!) {\n      markDevicesSeen(ids: $ids)\n    }\n  ": types.MarkDevicesSeenDocument,
    "\n    query EffectRunTargetDrawerNativeSupport($name: String!) {\n      nativeEffectSupport(name: $name) {\n        deviceId\n        status\n      }\n    }\n  ": types.EffectRunTargetDrawerNativeSupportDocument,
    "\n    subscription EffectRunTargetDrawerNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  ": types.EffectRunTargetDrawerNativeSupportChangedDocument,
    "\n    query EffectTimelineEditorNativeOptions {\n      nativeEffectOptions {\n        name\n        displayName\n        confirmedDeviceCount\n        untestedDeviceCount\n        unsupportedDeviceCount\n      }\n    }\n  ": types.EffectTimelineEditorNativeOptionsDocument,
    "\n    subscription EffectTimelineNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  ": types.EffectTimelineNativeSupportChangedDocument,
    "\n              mutation SetGradient($target: CommandTargetInput!, $state: DeviceStateInput!) {\n                setTargetState(target: $target, state: $state)\n              }\n            ": types.SetGradientDocument,
    "\n    query GuestSessionCurrent {\n      currentGuest {\n        id\n        expiresAt\n      }\n    }\n  ": types.GuestSessionCurrentDocument,
    "\n    subscription GuestSessionChanged {\n      guestChanged {\n        kind\n        guest {\n          id\n          expiresAt\n        }\n      }\n    }\n  ": types.GuestSessionChangedDocument,
    "\n    mutation RetryIntegration($provider: String!) {\n      retryIntegration(provider: $provider)\n    }\n  ": types.RetryIntegrationDocument,
    "\n      subscription LightEffectPlayback($type: String!, $id: ID!) {\n        effectPlayback(targetType: $type, targetId: $id) {\n          effectId\n          nativeName\n        }\n      }\n    ": types.LightEffectPlaybackDocument,
    "\n    query MyPasskeys {\n      myPasskeys {\n        id\n        revision\n        name\n        rpId\n        createdAt\n        lastUsedAt\n      }\n    }\n  ": types.MyPasskeysDocument,
    "\n    mutation RenamePasskey($id: ID!, $expectedRevision: Int!, $name: String!) {\n      renamePasskey(id: $id, expectedRevision: $expectedRevision, name: $name) {\n        id\n        revision\n        name\n      }\n    }\n  ": types.RenamePasskeyDocument,
    "\n    mutation RemovePasskey($id: ID!, $expectedRevision: Int!, $proof: PasskeyProofInput!) {\n      removePasskey(id: $id, expectedRevision: $expectedRevision, proof: $proof)\n    }\n  ": types.RemovePasskeyDocument,
    "\n          query IntegrationDevices($provider: String!) {\n            providerInventory(provider: $provider) {\n              autoAdd\n              revision\n              devices {\n                externalId\n                friendlyName\n                model\n                type\n                capabilities {\n                  name\n                  type\n                  label\n                  canSet\n                  canGet\n                  reportsValue\n                  valueMax\n                }\n                device {\n                  id\n                  revision\n                  name\n                  friendlyName\n                  disabled\n                  detached\n                  available\n                }\n              }\n            }\n          }\n        ": types.IntegrationDevicesDocument,
    "\n            mutation AddToHive($provider: String!, $ids: [ID!]!) {\n              addDevices(provider: $provider, ids: $ids)\n            }\n          ": types.AddToHiveDocument,
    "\n          mutation InventoryRename($id: ID!, $input: UpdateDeviceInput!) {\n            updateDevice(id: $id, input: $input) {\n              id\n              revision\n              name\n            }\n          }\n        ": types.InventoryRenameDocument,
    "\n              mutation AutoAddDevices(\n                $provider: String!\n                $enabled: Boolean!\n                $expectedRevision: Int!\n              ) {\n                setProviderAutoAdd(\n                  provider: $provider\n                  enabled: $enabled\n                  expectedRevision: $expectedRevision\n                )\n              }\n            ": types.AutoAddDevicesDocument,
    "\n        query RemovalPreview($ids: [ID!]!) {\n          deviceRemovalImpact(ids: $ids) {\n            snapshot\n            names\n            dependencies\n          }\n        }\n      ": types.RemovalPreviewDocument,
    "\n            mutation PurgeIntegration(\n              $provider: String!\n              $confirmation: String!\n              $snapshot: String!\n            ) {\n              deleteIntegration(\n                provider: $provider\n                removeDevices: true\n                confirmation: $confirmation\n                snapshot: $snapshot\n              )\n            }\n          ": types.PurgeIntegrationDocument,
    "\n            mutation RemoveFromHive($ids: [ID!]!, $confirmation: String!, $snapshot: String!) {\n              removeDevices(ids: $ids, confirmation: $confirmation, snapshot: $snapshot)\n            }\n          ": types.RemoveFromHiveDocument,
    "\n    query SceneCreateVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n        minimumLightness\n        maximumLightness\n      }\n    }\n  ": types.SceneCreateVibePreviewDocument,
    "\n    query SceneOutputRate {\n      zigbee2MqttConfig {\n        continuousCommandsPerSecond\n        activeContinuousDeviceIds\n      }\n    }\n  ": types.SceneOutputRateDocument,
    "\n    query GuidedVibeChoices($input: GuidedVibeRoundInput!) {\n      guidedVibeRound(input: $input) {\n        round\n        canFinish\n        complete\n        options {\n          id\n          labelId\n          preview {\n            width\n            height\n            pixels {\n              r\n              g\n              b\n            }\n            swatches {\n              x\n              y\n              color {\n                r\n                g\n                b\n              }\n            }\n          }\n        }\n      }\n    }\n  ": types.GuidedVibeChoicesDocument,
    "\n    query SceneEditorVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n    }\n  ": types.SceneEditorVibePreviewDocument,
    "\n  mutation RunEffect($effectId: ID!, $targetType: String!, $targetId: ID!) {\n    runEffect(effectId: $effectId, targetType: $targetType, targetId: $targetId) {\n      id\n    }\n  }\n": types.RunEffectDocument,
    "\n  mutation RunNativeEffect($nativeName: String!, $targetType: String!, $targetId: ID!) {\n    runNativeEffect(nativeName: $nativeName, targetType: $targetType, targetId: $targetId) {\n      runId\n      devices {\n        deviceId\n        status\n      }\n    }\n  }\n": types.RunNativeEffectDocument,
    "\n  mutation StopLightEffect($targetType: String!, $targetId: ID!) {\n    stopEffect(targetType: $targetType, targetId: $targetId)\n  }\n": types.StopLightEffectDocument,
    "\n  fragment AutomationConfigFields on AutomationConfig {\n    trigger {\n      mode\n      deviceId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      eventValue\n      eventType\n      customExpr\n      endpointId\n      webhookFilters {\n        source\n        path\n        operator\n        value {\n          stringValue\n          numberValue\n          booleanValue\n          nullValue\n        }\n      }\n      scheduleSubmode\n      cronExpr\n      scheduleHour\n      scheduleMinute\n      scheduleSecond\n      scheduleWeekdays\n      scheduleIntervalValue\n      scheduleIntervalUnit\n      graceMs\n      cooldownMs\n      holdMs\n    }\n    condition {\n      negate\n      mode\n      afterHour\n      afterMinute\n      beforeHour\n      beforeMinute\n      weekdays\n      targetType\n      targetId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      customExpr\n    }\n    operator {\n      kind\n    }\n    action {\n      actionType\n      targetType\n      targetId\n      targetExpr {\n        connector\n        subject\n        op\n        values\n      }\n      payload {\n        roomIds\n        options {\n          suction\n          water\n          repeats\n        }\n        action\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        sceneId\n        scenes\n        effectId\n        nativeName\n        field\n        delta\n        mode\n        settings {\n          capability\n          booleanValue\n          numberValue\n          stringValue\n        }\n        alarmId\n        severity\n        kind\n        message\n      }\n    }\n    macro {\n      name\n      negate\n      arguments\n    }\n  }\n": types.AutomationConfigFieldsFragmentDoc,
    "\n  fragment EffectClipConfigFields on EffectClipConfig {\n    setOnOff {\n      value\n    }\n    setBrightness {\n      value\n    }\n    setColor {\n      mode\n      rgb {\n        r\n        g\n        b\n      }\n      temp {\n        mireds\n      }\n    }\n    nativeEffect {\n      name\n    }\n  }\n": types.EffectClipConfigFieldsFragmentDoc,
    "\n  query AutomationAuthoringPreview($type: String!, $config: AutomationConfigInput!) {\n    automationNodePreview(type: $type, config: $config) {\n      expression\n      cron\n    }\n  }\n": types.AutomationAuthoringPreviewDocument,
    "\n  query SceneAuthoring($input: SceneAuthoringInput!) {\n    sceneAuthoring(input: $input) {\n      deviceId\n      lighting\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n  }\n": types.SceneAuthoringDocument,
    "\n  query Automation($id: ID!) {\n    automation(id: $id) {\n      revision\n      id\n      name\n      icon\n      enabled\n      validation {\n        valid\n        issues {\n          code\n          path\n          nodeId\n          severity\n          message\n        }\n      }\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n        positionX\n        positionY\n        runtimeState\n        pendingUntil\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n": types.AutomationDocument,
    "\n  query EffectEdit($id: ID!) {\n    effect(id: $id) {\n      revision\n      id\n      name\n      icon\n      kind\n      nativeName\n      pattern {\n        stops {\n          position\n          color\n          brightness\n        }\n        motion\n        arrangement\n        angle\n        reverse\n        mirror\n        repeat\n        speed\n        width\n        brightness\n      }\n      loop\n      durationMs\n      requiredCapabilities\n      tracks {\n        id\n        index\n        name\n        clips {\n          id\n          startMs\n          transitionMinMs\n          transitionMaxMs\n          kind\n          config {\n            ...EffectClipConfigFields\n          }\n        }\n      }\n    }\n  }\n": types.EffectEditDocument,
    "\n  mutation MapPageSetDisplayColor($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      revision\n      id\n      displayColor\n      displayBrightness\n    }\n  }\n": types.MapPageSetDisplayColorDocument,
    "\n  query MapNetworkTopologies {\n    networkTopologies {\n      provider\n      scannedAt\n      nodes {\n        id\n        deviceId\n        role\n      }\n      links {\n        source\n        target\n        kind\n        quality\n        stale\n      }\n    }\n  }\n": types.MapNetworkTopologiesDocument,
    "\n  subscription MapPageTopologyUpdated {\n    networkTopologyUpdated {\n      provider\n      scannedAt\n    }\n  }\n": types.MapPageTopologyUpdatedDocument,
    "\n  subscription MapPageDeviceTx {\n    deviceStateChanged {\n      deviceId\n    }\n  }\n": types.MapPageDeviceTxDocument,
    "\n  subscription MapPageActionTx {\n    deviceActionFired {\n      deviceId\n    }\n  }\n": types.MapPageActionTxDocument,
    "\n  query setupStatus {\n    setupStatus {\n      hasInitialUser\n    }\n  }\n": types.SetupStatusDocument,
    "\n  query Me {\n    me {\n      revision\n      id\n      username\n      name\n      avatarPath\n      theme\n      timeFormat\n      temperatureUnit\n      hapticsEnabled\n      language\n      createdAt\n      mustChangePassword\n    }\n  }\n": types.MeDocument,
    "\n  query LocalizedNamesBootstrap {\n    localizedNameSets {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n    settings {\n      key\n      value\n    }\n  }\n": types.LocalizedNamesBootstrapDocument,
    "\n  mutation GroupCommandsSetTargetState($target: CommandTargetInput!, $state: DeviceStateInput!) {\n    setTargetState(target: $target, state: $state)\n  }\n": types.GroupCommandsSetTargetStateDocument,
    "\n  mutation BeginPasskeyLogin {\n    beginPasskeyLogin {\n      id\n      options\n    }\n  }\n": types.BeginPasskeyLoginDocument,
    "\n  mutation BeginPasskeyVerification($removeId: ID) {\n    beginPasskeyVerification(removeId: $removeId) {\n      id\n      options\n    }\n  }\n": types.BeginPasskeyVerificationDocument,
    "\n  mutation BeginPasskeyRegistration($proof: PasskeyProofInput!) {\n    beginPasskeyRegistration(proof: $proof) {\n      id\n      options\n    }\n  }\n": types.BeginPasskeyRegistrationDocument,
    "\n  mutation FinishPasskeyRegistration($response: PasskeyResponseInput!, $name: String) {\n    finishPasskeyRegistration(response: $response, name: $name) {\n      id\n    }\n  }\n": types.FinishPasskeyRegistrationDocument,
    "\n  query ActiveAlarms {\n    alarms {\n      id\n      latestRowId\n      severity\n      kind\n      message\n      messageCode\n      messageArguments\n      source\n      count\n      firstRaisedAt\n      lastRaisedAt\n    }\n  }\n": types.ActiveAlarmsDocument,
    "\n  subscription AlarmEvents {\n    alarmEvent {\n      kind\n      clearedAlarmId\n      alarm {\n        id\n        latestRowId\n        severity\n        kind\n        message\n        messageCode\n        messageArguments\n        source\n        count\n        firstRaisedAt\n        lastRaisedAt\n      }\n    }\n  }\n": types.AlarmEventsDocument,
    "\n  query AssistantAvailability {\n    integrations {\n      provider\n      configured\n      enabled\n    }\n  }\n": types.AssistantAvailabilityDocument,
    "\n  fragment AutomationFields on AutomationGraph {\n    revision\n    id\n    name\n    icon\n    enabled\n    lastFiredAt\n    nodes {\n      id\n      type\n      config {\n        ...AutomationConfigFields\n      }\n    }\n    edges {\n      fromNodeId\n      toNodeId\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": types.AutomationFieldsFragmentDoc,
    "\n  query AutomationsStore {\n    automations {\n      ...AutomationFields\n    }\n  }\n": types.AutomationsStoreDocument,
    "\n  mutation AutomationsStoreCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n": types.AutomationsStoreCreateDocument,
    "\n  mutation AutomationsStoreUpdate($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      application {\n        success\n      }\n      revision\n      ...AutomationFields\n    }\n  }\n": types.AutomationsStoreUpdateDocument,
    "\n  mutation AutomationsStoreToggle($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n": types.AutomationsStoreToggleDocument,
    "\n  mutation AutomationsStoreDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n      application {\n        success\n      }\n    }\n  }\n": types.AutomationsStoreDeleteDocument,
    "\n  mutation AutomationsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteAutomations(ids: $ids) {\n      count\n      application {\n        success\n      }\n    }\n  }\n": types.AutomationsStoreBatchDeleteDocument,
    "\n  fragment CleaningTaskFields on CleaningTask {\n    id\n    scope\n    deviceId\n    mapId\n    roomIds\n    state\n    origin\n    elapsedMinutes\n    cleanedArea\n    error\n    createdAt\n    updatedAt\n    completedAt\n  }\n": types.CleaningTaskFieldsFragmentDoc,
    "\n  fragment CleaningMapFields on CleaningMap {\n    revision\n    id\n    name\n    width\n    height\n    origin {\n      x\n      y\n    }\n    metersPerPixel\n    rotation\n    robot {\n      x\n      y\n      angle\n    }\n    dock {\n      x\n      y\n      angle\n    }\n    layers {\n      kind\n      roomId\n      path\n    }\n    rooms {\n      id\n      name\n      x\n      y\n      area\n    }\n    areas {\n      kind\n      points {\n        x\n        y\n      }\n    }\n    walls {\n      x\n      y\n    }\n    path {\n      x\n      y\n    }\n  }\n": types.CleaningMapFieldsFragmentDoc,
    "\n  fragment CleaningRobotFields on CleaningDevice {\n    id: deviceId\n    deviceId\n    supported\n    controls {\n      action\n      enabled\n    }\n    model\n    modelId\n    manufacturer\n    status\n    battery\n    suction\n    water\n    elapsedMinutes\n    cleanedArea\n    progress\n    estimatedProgress\n    updatedAt\n    consumables {\n      name\n      percent\n      resettable\n    }\n    error\n    activeMapId\n    liveAt\n    mapError\n    maps {\n      id\n      name\n      revision\n    }\n    roomLinks {\n      mapId\n      mapRevision\n      revision\n      links {\n        roomId\n        areaId\n      }\n    }\n    activeTask {\n      ...CleaningTaskFields\n    }\n  }\n": types.CleaningRobotFieldsFragmentDoc,
    "\n  query CleaningStore {\n    cleaningDevices {\n      ...CleaningRobotFields\n    }\n  }\n": types.CleaningStoreDocument,
    "\n  subscription CleaningStoreChanged {\n    cleaningChanged\n  }\n": types.CleaningStoreChangedDocument,
    "\n  mutation CleaningControl($deviceId: ID!, $action: CleaningAction!) {\n    controlCleaning(deviceId: $deviceId, action: $action)\n  }\n": types.CleaningControlDocument,
    "\n  mutation CleaningPrepare($input: CleaningSelectionInput!) {\n    prepareCleaning(input: $input) {\n      scope\n      deviceId\n      mapId\n      roomIds\n      areaIds\n      revision\n      options {\n        suction\n        water\n        repeats\n      }\n    }\n  }\n": types.CleaningPrepareDocument,
    "\n  mutation CleaningStart($input: StartCleaningInput!) {\n    startCleaning(input: $input) {\n      ...CleaningTaskFields\n    }\n  }\n": types.CleaningStartDocument,
    "\n  query CleaningDetails($id: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n  }\n": types.CleaningDetailsDocument,
    "\n  query CleaningHistory($id: ID!, $before: String, $limit: Int!) {\n    cleaningHistory(deviceId: $id, before: $before, limit: $limit) {\n      ...CleaningTaskFields\n    }\n  }\n": types.CleaningHistoryDocument,
    "\n  fragment CleaningCalibrationFields on CleaningCalibration {\n    mapRotation\n    enabled\n    revision\n    valid\n    mapRevision\n    floorplanRevision\n    deviceId\n    mapId\n    floorplanId\n    anchors {\n      robot {\n        x\n        y\n      }\n      hive {\n        x\n        y\n      }\n    }\n    transform {\n      a\n      b\n      x\n      y\n    }\n  }\n": types.CleaningCalibrationFieldsFragmentDoc,
    "\n  query CleaningMapView($id: ID!, $mapId: ID!, $floorplanId: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n    cleaningCalibration(deviceId: $id, mapId: $mapId, floorplanId: $floorplanId) {\n      ...CleaningCalibrationFields\n    }\n  }\n": types.CleaningMapViewDocument,
    "\n  query DevicesInit {\n    devices {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": types.DevicesInitDocument,
    "\n  subscription DeviceStoreStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n": types.DeviceStoreStateChangedDocument,
    "\n  subscription DeviceStoreAttributesChanged {\n    deviceAttributesChanged {\n      deviceId\n      values {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": types.DeviceStoreAttributesChangedDocument,
    "\n  subscription DeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n": types.DeviceAvailabilityChangedDocument,
    "\n  subscription DeviceAdded {\n    deviceAdded {\n      revision\n      id\n      name\n      friendlyName\n      seen\n      disabled\n      detached\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": types.DeviceAddedDocument,
    "\n  subscription DeviceRemoved {\n    deviceRemoved\n  }\n": types.DeviceRemovedDocument,
    "\n  subscription DeviceStoreUpdated {\n    deviceUpdated {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n": types.DeviceStoreUpdatedDocument,
    "\n  fragment EffectFields on Effect {\n    revision\n    id\n    name\n    source\n    icon\n    kind\n    nativeName\n    pattern {\n      stops {\n        position\n        color\n        brightness\n      }\n      motion\n      arrangement\n      angle\n      reverse\n      mirror\n      repeat\n      speed\n      width\n      brightness\n    }\n    loop\n    durationMs\n    requiredCapabilities\n    tracks {\n      id\n      clips {\n        id\n        config {\n          nativeEffect {\n            name\n          }\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": types.EffectFieldsFragmentDoc,
    "\n  query EffectsStore {\n    effects {\n      ...EffectFields\n    }\n  }\n": types.EffectsStoreDocument,
    "\n  mutation EffectsStoreCreate($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      ...EffectFields\n    }\n  }\n": types.EffectsStoreCreateDocument,
    "\n  mutation EffectsStoreUpdate($input: UpdateEffectInput!) {\n    updateEffect(input: $input) {\n      revision\n      ...EffectFields\n    }\n  }\n": types.EffectsStoreUpdateDocument,
    "\n  mutation EffectsStoreDelete($id: ID!) {\n    deleteEffect(id: $id)\n  }\n": types.EffectsStoreDeleteDocument,
    "\n  mutation EffectsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteEffects(ids: $ids)\n  }\n": types.EffectsStoreBatchDeleteDocument,
    "\n  query DeviceEffectOptions {\n    nativeEffectOptions {\n      name\n      displayName\n      source\n      eligibleDeviceIds\n      confirmedDeviceCount\n      untestedDeviceCount\n      unsupportedDeviceCount\n    }\n  }\n": types.DeviceEffectOptionsDocument,
    "\n  subscription DeviceEffectSupportChanged {\n    nativeEffectSupportChanged\n  }\n": types.DeviceEffectSupportChangedDocument,
    "\n  fragment FloorplanFields on Floorplan {\n    revision\n    id\n    name\n    vertices {\n      id\n      x\n      y\n    }\n    walls {\n      id\n      vertexA\n      vertexB\n      thickness\n      curveX\n      curveY\n    }\n    openings {\n      id\n      wallId\n      t\n      width\n      kind\n    }\n    doorBindings {\n      openingId\n      deviceId\n      hingeSide\n      swingSide\n    }\n    rooms {\n      id\n      name\n      roomId\n      vertexIds\n    }\n    placements {\n      path {\n        x\n        y\n      }\n      memberType\n      memberId\n      x\n      y\n    }\n    furniture {\n      id\n      kind\n      x\n      y\n      width\n      height\n      rotation\n      occluder\n    }\n  }\n": types.FloorplanFieldsFragmentDoc,
    "\n  query FloorplanStore {\n    floorplan {\n      ...FloorplanFields\n    }\n  }\n": types.FloorplanStoreDocument,
    "\n  mutation FloorplanStoreUpdate($input: UpdateFloorplanInput!) {\n    updateFloorplan(input: $input) {\n      ...FloorplanFields\n    }\n  }\n": types.FloorplanStoreUpdateDocument,
    "\n  fragment GroupFields on Group {\n    revision\n    id\n    name\n    friendlyName\n    source\n    removed\n    icon\n    tags\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": types.GroupFieldsFragmentDoc,
    "\n  query GroupsStore {\n    groups {\n      ...GroupFields\n    }\n  }\n": types.GroupsStoreDocument,
    "\n  subscription GroupsStoreChanged {\n    groupsChanged\n  }\n": types.GroupsStoreChangedDocument,
    "\n  mutation GroupsStoreCreate($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      ...GroupFields\n    }\n  }\n": types.GroupsStoreCreateDocument,
    "\n  mutation GroupsStoreUpdate($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      ...GroupFields\n    }\n  }\n": types.GroupsStoreUpdateDocument,
    "\n  mutation GroupsStoreDelete($id: ID!) {\n    deleteGroup(id: $id)\n  }\n": types.GroupsStoreDeleteDocument,
    "\n  mutation GroupsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteGroups(ids: $ids)\n  }\n": types.GroupsStoreBatchDeleteDocument,
    "\n  mutation GroupsStoreAddMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      ...GroupFields\n    }\n  }\n": types.GroupsStoreAddMemberDocument,
    "\n  mutation GroupsStoreRemoveMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      ...GroupFields\n    }\n  }\n": types.GroupsStoreRemoveMemberDocument,
    "\n  subscription IntegrationConnections {\n    integrationConnections {\n      provider\n      phase\n      failure\n      canRetry\n    }\n  }\n": types.IntegrationConnectionsDocument,
    "\n  query DashboardLocalizedNamesBootstrap {\n    dashboardLocalization {\n      localizedNameSets {\n        revision\n        entityType\n        entityId\n        sourceLanguage\n        translations {\n          language\n          value\n        }\n      }\n      defaultContentLanguage\n      translateStandardRoomNames\n    }\n  }\n": types.DashboardLocalizedNamesBootstrapDocument,
    "\n  mutation UpdateLocalizedNameSet($input: LocalizedNameSetInput!) {\n    updateLocalizedNameSet(input: $input) {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n  }\n": types.UpdateLocalizedNameSetDocument,
    "\n  query MaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n      currentValue\n      targetValue\n      value\n      context\n      actionUrl\n      canComplete\n      device {\n        id\n        name\n        friendlyName\n        icon\n        type\n        available\n        disabled\n        detached\n        roles {\n          contact\n        }\n      }\n    }\n  }\n": types.MaintenanceTasksDocument,
    "\n  mutation CompleteMaintenanceTasks($ids: [ID!]!) {\n    completeMaintenanceTasks(ids: $ids) {\n      acceptedIds\n      skippedIds\n      failedIds\n    }\n  }\n": types.CompleteMaintenanceTasksDocument,
    "\n  subscription MaintenanceChanged {\n    maintenanceChanged\n  }\n": types.MaintenanceChangedDocument,
    "\n  fragment RoomFields on Room {\n    revision\n    id\n    name\n    icon\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": types.RoomFieldsFragmentDoc,
    "\n  query RoomsStore {\n    rooms {\n      ...RoomFields\n    }\n  }\n": types.RoomsStoreDocument,
    "\n  mutation RoomsStoreCreate($input: CreateRoomInput!) {\n    createRoom(input: $input) {\n      ...RoomFields\n    }\n  }\n": types.RoomsStoreCreateDocument,
    "\n  mutation RoomsStoreUpdate($id: ID!, $input: UpdateRoomInput!) {\n    updateRoom(id: $id, input: $input) {\n      ...RoomFields\n    }\n  }\n": types.RoomsStoreUpdateDocument,
    "\n  mutation RoomsStoreDelete($id: ID!) {\n    deleteRoom(id: $id)\n  }\n": types.RoomsStoreDeleteDocument,
    "\n  mutation RoomsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteRooms(ids: $ids)\n  }\n": types.RoomsStoreBatchDeleteDocument,
    "\n  mutation RoomsStoreAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      ...RoomFields\n    }\n  }\n": types.RoomsStoreAddMemberDocument,
    "\n  mutation RoomsStoreRemoveMember($id: ID!) {\n    removeRoomMember(id: $id) {\n      ...RoomFields\n    }\n  }\n": types.RoomsStoreRemoveMemberDocument,
    "\n  fragment SceneFields on Scene {\n    incomplete\n    revision\n    id\n    name\n    icon\n    rooms {\n      id\n      name\n      icon\n    }\n    targets {\n      id\n      targetType\n      targetId\n      name\n      target {\n        ... on Device {\n          id\n          deviceName: name\n          friendlyName\n          type\n        }\n        ... on Group {\n          id\n          groupName: name\n          friendlyName\n          icon\n          removed\n        }\n        ... on Room {\n          id\n          name\n          icon\n        }\n      }\n      expression {\n        connector\n        subject\n        op\n        values\n      }\n    }\n    lighting {\n      patternId\n      dynamicSource {\n        domain\n        sourceKind\n        presetId\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n      overrides {\n        deviceId\n        kind\n        state {\n          zones {\n            hue\n            saturation\n            brightness\n            kelvin\n          }\n          on\n          brightness\n          colorTemp\n          color {\n            r\n            g\n            b\n            x\n            y\n          }\n          transition\n          targetTemperature\n          hvacMode\n          fanMode\n          swing\n        }\n        effectId\n        nativeEffectName\n      }\n    }\n    supportingStates {\n      deviceId\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n    preview {\n      width\n      height\n      pixels {\n        r\n        g\n        b\n      }\n      swatches {\n        x\n        y\n        color {\n          r\n          g\n          b\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n    activatedAt\n  }\n": types.SceneFieldsFragmentDoc,
    "\n  query ScenesStore {\n    scenes {\n      ...SceneFields\n    }\n  }\n": types.ScenesStoreDocument,
    "\n  mutation ScenesStoreCreate($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      ...SceneFields\n    }\n  }\n": types.ScenesStoreCreateDocument,
    "\n  mutation ScenesStoreUpdate($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      application {\n        success\n      }\n      ...SceneFields\n    }\n  }\n": types.ScenesStoreUpdateDocument,
    "\n  mutation ScenesStoreDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n": types.ScenesStoreDeleteDocument,
    "\n  mutation ScenesStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteScenes(ids: $ids)\n  }\n": types.ScenesStoreBatchDeleteDocument,
    "\n  mutation ScenesStoreApply($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n": types.ScenesStoreApplyDocument,
    "\n  mutation ScenesStoreStop($sceneId: ID!) {\n    deactivateScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n": types.ScenesStoreStopDocument,
    "\n  subscription ScenesStoreActiveChanged {\n    sceneActiveChanged {\n      sceneId\n      activatedAt\n    }\n  }\n": types.ScenesStoreActiveChangedDocument,
    "\n  query StateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n": types.StateHistoryDocument,
    "\n  query AggregatedStateHistory($filter: AggregatedStateHistoryFilter!) {\n    aggregatedStateHistory(filter: $filter) {\n      field\n      points {\n        at\n        value\n      }\n    }\n  }\n": types.AggregatedStateHistoryDocument,
    "\n  query VibeCatalog {\n    vibePresets {\n      id\n      category\n      domain\n      seed\n      brightness\n      movement\n      cycleSeconds\n      preview {\n        width\n        height\n        pixels {\n          r\n          g\n          b\n        }\n        swatches {\n          x\n          y\n          color {\n            r\n            g\n            b\n          }\n        }\n      }\n    }\n  }\n": types.VibeCatalogDocument,
    "\n  fragment WebhookEndpointFields on WebhookEndpoint {\n    revision\n    id\n    name\n    enabled\n    rateLimitCount\n    rateLimitWindowMs\n    createdAt\n    updatedAt\n    lastDeliveryAt\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n": types.WebhookEndpointFieldsFragmentDoc,
    "\n  query WebhookEndpointsStore {\n    webhookEndpoints {\n      ...WebhookEndpointFields\n    }\n  }\n": types.WebhookEndpointsStoreDocument,
    "\n  mutation WebhookEndpointsStoreCreate($input: CreateWebhookEndpointInput!) {\n    createWebhookEndpoint(input: $input) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n": types.WebhookEndpointsStoreCreateDocument,
    "\n  mutation WebhookEndpointsStoreUpdate($id: ID!, $input: UpdateWebhookEndpointInput!) {\n    updateWebhookEndpoint(id: $id, input: $input) {\n      ...WebhookEndpointFields\n    }\n  }\n": types.WebhookEndpointsStoreUpdateDocument,
    "\n  mutation WebhookEndpointsStoreRotate($id: ID!) {\n    rotateWebhookEndpointSecret(id: $id) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n": types.WebhookEndpointsStoreRotateDocument,
    "\n  mutation WebhookEndpointsStoreDelete($id: ID!) {\n    deleteWebhookEndpoint(id: $id)\n  }\n": types.WebhookEndpointsStoreDeleteDocument,
    "\n  mutation WebhookEndpointsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteWebhookEndpoints(ids: $ids)\n  }\n": types.WebhookEndpointsStoreBatchDeleteDocument,
    "\n  subscription WebhookEndpointsStoreDeliveryRecorded {\n    webhookDeliveryRecorded {\n      id\n      endpointId\n      receivedAt\n    }\n  }\n": types.WebhookEndpointsStoreDeliveryRecordedDocument,
    "\n    query LayoutCurrentGuest {\n      currentGuest {\n        id\n        language\n      }\n    }\n  ": types.LayoutCurrentGuestDocument,
    "\n    mutation LayoutGuestAutoLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          language\n        }\n      }\n    }\n  ": types.LayoutGuestAutoLoginDocument,
    "\n    mutation LayoutUpdateCurrentGuestLanguage($language: Language!) {\n      updateCurrentGuestLanguage(language: $language) {\n        id\n        language\n      }\n    }\n  ": types.LayoutUpdateCurrentGuestLanguageDocument,
    "\n    query AuditHistory($filter: AuditFilter, $before: String) {\n      audit(filter: $filter, before: $before, limit: 50) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  ": types.AuditHistoryDocument,
    "\n    subscription AuditLive($filter: AuditFilter, $after: String!) {\n      auditStream(filter: $filter, after: $after) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  ": types.AuditLiveDocument,
    "\n    mutation AutomationEditUpdate($id: ID!, $input: UpdateAutomationInput!) {\n      updateAutomation(id: $id, input: $input) {\n        application {\n          success\n        }\n        revision\n        id\n        name\n        icon\n        enabled\n        validation {\n          valid\n          issues {\n            code\n            path\n            nodeId\n            severity\n            message\n          }\n        }\n        definitions\n        nodes {\n          id\n          type\n          config {\n            ...AutomationConfigFields\n          }\n          positionX\n          positionY\n          runtimeState\n          pendingUntil\n        }\n        edges {\n          fromNodeId\n          toNodeId\n        }\n      }\n    }\n  ": types.AutomationEditUpdateDocument,
    "\n    mutation AutomationEditFireTrigger($automationId: ID!, $nodeId: ID!) {\n      fireAutomationTrigger(automationId: $automationId, nodeId: $nodeId)\n    }\n  ": types.AutomationEditFireTriggerDocument,
    "\n    query AutomationEditEffects {\n      effects {\n        id\n        name\n      }\n      nativeEffectOptions {\n        name\n        displayName\n      }\n    }\n  ": types.AutomationEditEffectsDocument,
    "\n    query AutomationEditGroupReference($id: ID!) {\n      group(id: $id) {\n        id\n        name\n        friendlyName\n        source\n        removed\n        members {\n          id\n          memberType\n          memberId\n        }\n      }\n    }\n  ": types.AutomationEditGroupReferenceDocument,
    "\n    subscription AutomationEditNodeActivated($automationId: ID) {\n      automationNodeActivated(automationId: $automationId) {\n        automationId\n        nodeId\n        active\n        pendingUntil\n      }\n    }\n  ": types.AutomationEditNodeActivatedDocument,
    "\n    mutation completeFirstPasswordChange($newPassword: String!) {\n      completeFirstPasswordChange(newPassword: $newPassword)\n    }\n  ": types.CompleteFirstPasswordChangeDocument,
    "\n    mutation SetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  ": types.SetDeviceStateDocument,
    "\n    mutation DeviceDetailSetConfiguration(\n      $deviceId: ID!\n      $settings: [DeviceAttributeValueInput!]!\n    ) {\n      setDeviceConfiguration(deviceId: $deviceId, settings: $settings)\n    }\n  ": types.DeviceDetailSetConfigurationDocument,
    "\n    mutation DeviceDetailUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  ": types.DeviceDetailUpdateDeviceDocument,
    "\n    query DeviceDetail($id: ID!) {\n      zigbee2MqttConfig {\n        frontendUrl\n      }\n      device(id: $id) {\n        revision\n        id\n        source\n        image {\n          version\n        }\n        zigbee2Mqtt {\n          networkType\n          ieeeAddress\n          addressVendor\n          networkAddress\n          supported\n          interviewState\n          interviewCompleted\n          interviewing\n          description\n          manufacturer\n          modelId\n          powerSource\n          softwareBuildId\n          dateCode\n          definitionUrl\n          definition {\n            model\n            vendor\n            description\n            source\n            icon\n            supportsOta\n          }\n          ota {\n            state\n            installedVersion\n            latestVersion\n            progress\n          }\n          bridgeInfo {\n            adapterType\n            firmwareVersion\n            channel\n            panId\n            extendedPanId\n            zigbee2MqttVersion\n            zigbee2MqttCommit\n            zigbeeHerdsmanVersion\n            zigbeeHerdsmanConvertersVersion\n          }\n        }\n      }\n    }\n  ": types.DeviceDetailDocument,
    "\n    query DeviceZigbeeDocumentation($id: ID!) {\n      device(id: $id) {\n        zigbee2Mqtt {\n          documentation {\n            sourceUrl\n            lastCheckedAt\n            model\n            vendor\n            description\n            exposes\n            batteryType\n          }\n        }\n      }\n    }\n  ": types.DeviceZigbeeDocumentationDocument,
    "\n    mutation EffectEditUpdate($input: UpdateEffectInput!) {\n      updateEffect(input: $input) {\n        revision\n        id\n        name\n        icon\n        loop\n        durationMs\n        requiredCapabilities\n        pattern {\n          stops {\n            position\n            color\n            brightness\n          }\n          motion\n          arrangement\n          angle\n          reverse\n          mirror\n          repeat\n          speed\n          width\n          brightness\n        }\n        tracks {\n          id\n          index\n          name\n          clips {\n            id\n            startMs\n            transitionMinMs\n            transitionMaxMs\n            kind\n            config {\n              ...EffectClipConfigFields\n            }\n          }\n        }\n      }\n    }\n  ": types.EffectEditUpdateDocument,
    "\n    query IntegrationsPage {\n      integrations {\n        provider\n        name\n        configured\n        deviceCount\n        connection {\n          provider\n          phase\n          failure\n          canRetry\n        }\n      }\n    }\n  ": types.IntegrationsPageDocument,
    "\n    mutation DeleteIntegration($provider: String!) {\n      deleteIntegration(provider: $provider)\n    }\n  ": types.DeleteIntegrationDocument,
    "\n    query ClaudeIntegrationConfig {\n      managedCredentials {\n        claudeToken\n      }\n      claudeConfig {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  ": types.ClaudeIntegrationConfigDocument,
    "\n    mutation ClaudeIntegrationSave($input: ClaudeConfigInput!, $expectedRevision: Int!) {\n      updateClaudeConfig(input: $input, expectedRevision: $expectedRevision) {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  ": types.ClaudeIntegrationSaveDocument,
    "\n    mutation ClaudeIntegrationTest($input: ClaudeConfigInput!) {\n      testClaudeConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": types.ClaudeIntegrationTestDocument,
    "\n    mutation ClaudeIntegrationModels($token: String!) {\n      discoverClaudeModels(token: $token) {\n        id\n        name\n        resolvedModel\n      }\n    }\n  ": types.ClaudeIntegrationModelsDocument,
    "\n    query DreameSettings {\n      managedCredentials {\n        dreamePassword\n      }\n      dreameConfig {\n        revision\n        email\n        password\n        region\n        enabled\n      }\n    }\n  ": types.DreameSettingsDocument,
    "\n    mutation DreameSettingsSave($input: DreameConfigInput!, $expectedRevision: Int!) {\n      updateDreameConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          email\n          password\n          region\n          enabled\n        }\n      }\n    }\n  ": types.DreameSettingsSaveDocument,
    "\n    mutation DreameSettingsTest($input: DreameConfigInput!) {\n      testDreameConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": types.DreameSettingsTestDocument,
    "\n    mutation DreameSettingsDiagnostics {\n      readDreameDiagnostics {\n        authenticated\n        completedAt\n        reads {\n          name\n          json\n          error\n        }\n        devices {\n          id\n          name\n          model\n          reads {\n            name\n            json\n            error\n          }\n          properties {\n            name\n            siid\n            piid\n            value\n            code\n          }\n          maps {\n            ...CleaningMapFields\n          }\n        }\n      }\n    }\n  ": types.DreameSettingsDiagnosticsDocument,
    "\n    mutation CleaningOverlaySave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        revision\n        enabled\n      }\n    }\n  ": types.CleaningOverlaySaveDocument,
    "\n    mutation CleaningAlignmentSave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        ...CleaningCalibrationFields\n      }\n    }\n  ": types.CleaningAlignmentSaveDocument,
    "\n    mutation CleaningRoomLinksSave($input: CleaningRoomLinksInput!) {\n      updateCleaningRoomLinks(input: $input) {\n        mapId\n        mapRevision\n        revision\n        links {\n          roomId\n          areaId\n        }\n      }\n    }\n  ": types.CleaningRoomLinksSaveDocument,
    "\n        query LifxSettings {\n          lifxConfig {\n            revision\n            enabled\n            addresses\n          }\n        }\n      ": types.LifxSettingsDocument,
    "\n              mutation LifxScan {\n                refreshLifx\n              }\n            ": types.LifxScanDocument,
    "\n          mutation SaveLifx($enabled: Boolean!, $addresses: [String!]!, $expectedRevision: Int!) {\n            updateLifxConfig(\n              expectedRevision: $expectedRevision\n              enabled: $enabled\n              addresses: $addresses\n            ) {\n              revision\n              enabled\n              addresses\n            }\n          }\n        ": types.SaveLifxDocument,
    "\n    query TuyaConfigPage {\n      managedCredentials {\n        tuyaAccessSecret\n      }\n      tuyaConfig {\n        revision\n        accessId\n        accessSecret\n        region\n        enabled\n      }\n    }\n  ": types.TuyaConfigPageDocument,
    "\n    mutation UpdateTuyaConfig($input: TuyaConfigInput!, $expectedRevision: Int!) {\n      updateTuyaConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          accessId\n          accessSecret\n          region\n          enabled\n        }\n      }\n    }\n  ": types.UpdateTuyaConfigDocument,
    "\n    mutation TestTuyaConnection($input: TuyaConfigInput!) {\n      testTuyaConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": types.TestTuyaConnectionDocument,
    "\n    mutation SyncTuyaDevices {\n      syncTuyaDevices {\n        id\n      }\n    }\n  ": types.SyncTuyaDevicesDocument,
    "\n    query Zigbee2MqttConfigPage {\n      managedCredentials {\n        mqttPassword\n      }\n      zigbee2MqttConfig {\n        revision\n        broker\n        brokerIp\n        frontendUrl\n        username\n        password\n        transport\n        enabled\n        scanScheduleEnabled\n        scanHour\n        scanMinute\n        scanStartedAt\n        interactiveCommandsPerSecond\n        continuousCommandsPerSecond\n      }\n    }\n  ": types.Zigbee2MqttConfigPageDocument,
    "\n    mutation UpdateZigbee2MqttConfig($input: Zigbee2MqttConfigInput!, $expectedRevision: Int!) {\n      updateZigbee2MqttConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          broker\n          brokerIp\n          frontendUrl\n          username\n          password\n          transport\n          enabled\n          scanScheduleEnabled\n          scanHour\n          scanMinute\n          scanStartedAt\n          interactiveCommandsPerSecond\n          continuousCommandsPerSecond\n        }\n      }\n    }\n  ": types.UpdateZigbee2MqttConfigDocument,
    "\n    mutation TestZigbee2MqttConnection($input: Zigbee2MqttConfigInput!) {\n      testZigbee2MqttConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  ": types.TestZigbee2MqttConnectionDocument,
    "\n    mutation ScanZigbee2MqttNetwork {\n      scanZigbee2MqttNetwork\n    }\n  ": types.ScanZigbee2MqttNetworkDocument,
    "\n    query Zigbee2MqttScanState {\n      zigbee2MqttConfig {\n        revision\n        scanStartedAt\n      }\n      networkTopologies {\n        provider\n        scannedAt\n      }\n    }\n  ": types.Zigbee2MqttScanStateDocument,
    "\n    subscription Zigbee2MqttScanUpdates($provider: String) {\n      networkTopologyUpdated(provider: $provider) {\n        provider\n        scannedAt\n        nodeCount\n        linkCount\n      }\n    }\n  ": types.Zigbee2MqttScanUpdatesDocument,
    "\n    mutation DiscoverMqttBrokers {\n      discoverMqttBrokers {\n        available\n        brokers {\n          name\n          host\n          address\n          port\n          transport\n        }\n      }\n    }\n  ": types.DiscoverMqttBrokersDocument,
    "\n    fragment SignedIn on AuthPayload {\n      token\n      user {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  ": types.SignedInFragmentDoc,
    "\n    mutation login($input: LoginInput!) {\n      login(input: $input) {\n        ...SignedIn\n      }\n    }\n  ": types.LoginDocument,
    "\n    mutation FinishPasskeyLogin($response: PasskeyResponseInput!) {\n      finishPasskeyLogin(response: $response) {\n        ...SignedIn\n      }\n    }\n  ": types.FinishPasskeyLoginDocument,
    "\n    mutation GuestLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          name\n          language\n          expiresAt\n        }\n      }\n    }\n  ": types.GuestLoginDocument,
    "\n    query Logs($limit: Int) {\n      logs(limit: $limit) {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  ": types.LogsDocument,
    "\n    subscription LogStream {\n      logStream {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  ": types.LogStreamDocument,
    "\n    mutation ProfileUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n      updateCurrentUser(input: $input) {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  ": types.ProfileUpdateCurrentUserDocument,
    "\n    mutation ProfileChangePassword($input: ChangePasswordInput!) {\n      changePassword(input: $input)\n    }\n  ": types.ProfileChangePasswordDocument,
    "\n    mutation ProfileForceLogoutAll {\n      forceLogoutAllSessions\n    }\n  ": types.ProfileForceLogoutAllDocument,
    "\n    query SceneEditorEffects {\n      effects {\n        id\n        name\n        icon\n        kind\n        nativeName\n        loop\n        requiredCapabilities\n      }\n    }\n  ": types.SceneEditorEffectsDocument,
    "\n    query Settings {\n      settings {\n        revision\n        key\n        value\n      }\n    }\n  ": types.SettingsDocument,
    "\n    mutation UpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n      updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n        revision\n        application {\n          success\n        }\n        key\n        value\n      }\n    }\n  ": types.UpdateSettingDocument,
    "\n    mutation createInitialUser($input: CreateInitialUserInput!) {\n      createInitialUser(input: $input) {\n        token\n        user {\n          id\n          username\n          name\n        }\n      }\n    }\n  ": types.CreateInitialUserDocument,
    "\n    query AccountsList {\n      users {\n        id\n        username\n        name\n        avatarPath\n      }\n      guests {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  ": types.AccountsListDocument,
    "\n    mutation UsersCreate($input: CreateUserInput!) {\n      createUser(input: $input) {\n        id\n        username\n        name\n        avatarPath\n      }\n    }\n  ": types.UsersCreateDocument,
    "\n    mutation UsersDelete($id: ID!) {\n      deleteUser(id: $id)\n    }\n  ": types.UsersDeleteDocument,
    "\n    mutation UsersBatchDelete($ids: [ID!]!) {\n      batchDeleteUsers(ids: $ids)\n    }\n  ": types.UsersBatchDeleteDocument,
    "\n    mutation UsersResetPassword($id: ID!, $newPassword: String!) {\n      resetUserPassword(id: $id, newPassword: $newPassword)\n    }\n  ": types.UsersResetPasswordDocument,
    "\n    mutation GuestsCreate($input: CreateGuestInput!) {\n      createGuest(input: $input) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  ": types.GuestsCreateDocument,
    "\n    mutation GuestsExtend($id: ID!, $durationMinutes: Int!) {\n      extendGuest(id: $id, durationMinutes: $durationMinutes) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  ": types.GuestsExtendDocument,
    "\n    mutation GuestsDelete($id: ID!) {\n      deleteGuest(id: $id)\n    }\n  ": types.GuestsDeleteDocument,
    "\n    mutation GuestsBatchDelete($ids: [ID!]!) {\n      batchDeleteGuests(ids: $ids)\n    }\n  ": types.GuestsBatchDeleteDocument,
    "\n    query WebhookDetailDeliveries($endpointId: ID!, $limit: Int) {\n      webhookDeliveries(endpointId: $endpointId, limit: $limit) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  ": types.WebhookDetailDeliveriesDocument,
    "\n    subscription WebhookDetailDeliveryRecorded($endpointId: ID) {\n      webhookDeliveryRecorded(endpointId: $endpointId) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  ": types.WebhookDetailDeliveryRecordedDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserAutomationEditorCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserAutomationEditorCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query BrowserAutomationEditorConfig($id: ID!) {\n    automation(id: $id) {\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query BrowserAutomationEditorConfig($id: ID!) {\n    automation(id: $id) {\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserAutomationEditorDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserAutomationEditorDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserAutomationEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserAutomationEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EAutomationsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n"): (typeof documents)["\n  query E2EAutomationsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ECreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2ECreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EAutomations {\n    automations {\n      id\n      name\n      enabled\n    }\n  }\n"): (typeof documents)["\n  query E2EAutomations {\n    automations {\n      id\n      name\n      enabled\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EUpdateAutomation($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2EUpdateAutomation($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      id\n      name\n      enabled\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EToggleAutomation($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      id\n      enabled\n    }\n  }\n"): (typeof documents)["\n  mutation E2EToggleAutomation($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      id\n      enabled\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n"): (typeof documents)["\n  mutation E2EDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EAutomationsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation E2EAutomationsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EAutomationsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation E2EAutomationsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EAutomationsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EAutomationsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DashboardBrowserCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation DashboardBrowserCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DashboardBrowserAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation DashboardBrowserAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DashboardBrowserCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation DashboardBrowserCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DashboardBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"): (typeof documents)["\n  mutation DashboardBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DashboardBrowserDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"): (typeof documents)["\n  mutation DashboardBrowserDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EDevicesList {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EDevicesList {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EDevice($id: ID!) {\n    device(id: $id) {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EDevice($id: ID!) {\n    device(id: $id) {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EZigbeeDeviceMetadata($id: ID!) {\n    device(id: $id) {\n      image {\n        version\n      }\n      zigbee2Mqtt {\n        ieeeAddress\n        networkAddress\n        supported\n        softwareBuildId\n        definitionUrl\n        definition {\n          model\n          vendor\n          description\n          supportsOta\n        }\n        ota {\n          state\n          installedVersion\n          latestVersion\n          progress\n        }\n        bridgeInfo {\n          adapterType\n          firmwareVersion\n          channel\n          panId\n          extendedPanId\n          zigbee2MqttVersion\n          zigbee2MqttCommit\n          zigbeeHerdsmanVersion\n          zigbeeHerdsmanConvertersVersion\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EZigbeeDeviceMetadata($id: ID!) {\n    device(id: $id) {\n      image {\n        version\n      }\n      zigbee2Mqtt {\n        ieeeAddress\n        networkAddress\n        supported\n        softwareBuildId\n        definitionUrl\n        definition {\n          model\n          vendor\n          description\n          supportsOta\n        }\n        ota {\n          state\n          installedVersion\n          latestVersion\n          progress\n        }\n        bridgeInfo {\n          adapterType\n          firmwareVersion\n          channel\n          panId\n          extendedPanId\n          zigbee2MqttVersion\n          zigbee2MqttCommit\n          zigbeeHerdsmanVersion\n          zigbeeHerdsmanConvertersVersion\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ESetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n    setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n  }\n"): (typeof documents)["\n  mutation E2ESetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n    setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation E2EUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EDevicesDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription E2EDevicesDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserEditorCreateEffect($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserEditorCreateEffect($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserEditorDeleteEffect($id: ID!) {\n    deleteEffect(id: $id)\n  }\n"): (typeof documents)["\n  mutation BrowserEditorDeleteEffect($id: ID!) {\n    deleteEffect(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserEditorSetLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EErrorsScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query E2EErrorsScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EErrorsAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query E2EErrorsAutomation($id: ID!) {\n    automation(id: $id) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EErrorsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation E2EErrorsAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EErrorsDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EErrorsDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EErrorsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation E2EErrorsCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EErrorsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EErrorsDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ECreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2ECreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n      members {\n        id\n        memberType\n        memberId\n        device {\n          id\n          name\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2EAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n      members {\n        id\n        memberType\n        memberId\n        device {\n          id\n          name\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EGroup($id: ID!) {\n    group(id: $id) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EGroup($id: ID!) {\n    group(id: $id) {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EGroups {\n    groups {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EGroups {\n    groups {\n      id\n      name\n      members {\n        id\n        memberType\n        memberId\n      }\n      resolvedDevices {\n        id\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EUpdateGroup($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation E2EUpdateGroup($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ERemoveGroupMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      id\n      members {\n        id\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2ERemoveGroupMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      id\n      members {\n        id\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EGroupsDevices {\n    devices {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query E2EGroupsDevices {\n    devices {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserGuestCreate($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserGuestCreate($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserGuestDelete($id: ID!) {\n    deleteGuest(id: $id)\n  }\n"): (typeof documents)["\n  mutation BrowserGuestDelete($id: ID!) {\n    deleteGuest(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ECreateGuest($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n      name\n      language\n      expiresAt\n      createdAt\n    }\n  }\n"): (typeof documents)["\n  mutation E2ECreateGuest($input: CreateGuestInput!) {\n    createGuest(input: $input) {\n      id\n      name\n      language\n      expiresAt\n      createdAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EExtendGuest($id: ID!) {\n    extendGuest(id: $id, durationMinutes: 60) {\n      id\n      expiresAt\n    }\n  }\n"): (typeof documents)["\n  mutation E2EExtendGuest($id: ID!) {\n    extendGuest(id: $id, durationMinutes: 60) {\n      id\n      expiresAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EDeleteGuest($id: ID!) {\n    deleteGuest(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EDeleteGuest($id: ID!) {\n    deleteGuest(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LocaleBootstrapState {\n    me {\n      language\n    }\n    settings {\n      key\n      value\n    }\n    devices {\n      id\n      friendlyName\n    }\n  }\n"): (typeof documents)["\n  query LocaleBootstrapState {\n    me {\n      language\n    }\n    settings {\n      key\n      value\n    }\n    devices {\n      id\n      friendlyName\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapUpdateLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapUpdateLanguage($language: Language!, $expectedRevision: Int!) {\n    updateCurrentUser(input: { language: $language, expectedRevision: $expectedRevision }) {\n      language\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapUpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n    updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n      key\n      value\n    }\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapUpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n    updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n      key\n      value\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapCreateRoom($name: String!) {\n    createRoom(input: { name: $name }) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapCreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LocaleBootstrapDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"): (typeof documents)["\n  mutation LocaleBootstrapDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query BrowserSceneFixtures {\n    devices {\n      id\n      friendlyName\n      type\n    }\n    vibePresets {\n      id\n    }\n  }\n"): (typeof documents)["\n  query BrowserSceneFixtures {\n    devices {\n      id\n      friendlyName\n      type\n    }\n    vibePresets {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSceneCreateStructure($room: CreateRoomInput!, $group: CreateGroupInput!) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserSceneCreateStructure($room: CreateRoomInput!, $group: CreateGroupInput!) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSceneAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserSceneAddRoomMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSceneAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserSceneAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSceneDeleteFixtures($roomId: ID!, $groupId: ID!) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n  }\n"): (typeof documents)["\n  mutation BrowserSceneDeleteFixtures($roomId: ID!, $groupId: ID!) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSceneDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n"): (typeof documents)["\n  mutation BrowserSceneDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EScenesDevices {\n    devices {\n      id\n      name\n      type\n    }\n  }\n"): (typeof documents)["\n  query E2EScenesDevices {\n    devices {\n      id\n      name\n      type\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ECreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2ECreateScene($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EApplyScene($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation E2EApplyScene($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EScene($id: ID!) {\n    scene(id: $id) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EDeleteScene($id: ID!) {\n    deleteScene(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EScenes {\n    scenes {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EScenes {\n    scenes {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EUpdateScene($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2EUpdateScene($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      id\n      name\n      targets {\n        targetType\n        targetId\n      }\n      lighting {\n        overrides {\n          deviceId\n          kind\n          state {\n            on\n            brightness\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EScenesCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation E2EScenesCreateGroup($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EScenesAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation E2EScenesAddGroupMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EScenesDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EScenesDeleteGroup($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSearchCreateFixtures(\n    $room: CreateRoomInput!\n    $group: CreateGroupInput!\n    $scene: CreateSceneInput!\n    $automation: CreateAutomationInput!\n    $effect: CreateEffectInput!\n    $alarm: RaiseAlarmInput!\n  ) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n    scene: createScene(input: $scene) {\n      id\n    }\n    automation: createAutomation(input: $automation) {\n      id\n    }\n    effect: createEffect(input: $effect) {\n      id\n    }\n    alarm: raiseAlarm(input: $alarm) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation BrowserSearchCreateFixtures(\n    $room: CreateRoomInput!\n    $group: CreateGroupInput!\n    $scene: CreateSceneInput!\n    $automation: CreateAutomationInput!\n    $effect: CreateEffectInput!\n    $alarm: RaiseAlarmInput!\n  ) {\n    room: createRoom(input: $room) {\n      id\n    }\n    group: createGroup(input: $group) {\n      id\n    }\n    scene: createScene(input: $scene) {\n      id\n    }\n    automation: createAutomation(input: $automation) {\n      id\n    }\n    effect: createEffect(input: $effect) {\n      id\n    }\n    alarm: raiseAlarm(input: $alarm) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BrowserSearchDeleteFixtures(\n    $roomId: ID!\n    $groupId: ID!\n    $sceneId: ID!\n    $automationId: ID!\n    $effectId: ID!\n    $alarmId: ID!\n  ) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n    deleteScene(id: $sceneId)\n    deleteAutomation(id: $automationId) {\n      count\n    }\n    deleteEffect(id: $effectId)\n    deleteAlarm(alarmId: $alarmId)\n  }\n"): (typeof documents)["\n  mutation BrowserSearchDeleteFixtures(\n    $roomId: ID!\n    $groupId: ID!\n    $sceneId: ID!\n    $automationId: ID!\n    $effectId: ID!\n    $alarmId: ID!\n  ) {\n    deleteRoom(id: $roomId)\n    deleteGroup(id: $groupId)\n    deleteScene(id: $sceneId)\n    deleteAutomation(id: $automationId) {\n      count\n    }\n    deleteEffect(id: $effectId)\n    deleteAlarm(alarmId: $alarmId)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query BrowserSearchMaintenanceTasks {\n    maintenanceTasks {\n      kind\n    }\n  }\n"): (typeof documents)["\n  query BrowserSearchMaintenanceTasks {\n    maintenanceTasks {\n      kind\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query BrowserSearchDevices {\n    devices {\n      id\n      friendlyName\n    }\n  }\n"): (typeof documents)["\n  query BrowserSearchDevices {\n    devices {\n      id\n      friendlyName\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EDevices {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n    }\n  }\n"): (typeof documents)["\n  query E2EDevices {\n    devices {\n      id\n      name\n      friendlyName\n      source\n      type\n      available\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation HistoryBrowserCreateRoom {\n    createRoom(input: { name: \"History cache room\" }) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation HistoryBrowserCreateRoom {\n    createRoom(input: { name: \"History cache room\" }) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation HistoryBrowserAddSensor($roomId: ID!) {\n    addRoomMember(\n      input: { roomId: $roomId, memberType: \"device\", memberId: \"0x00158d0004d5e6f7\" }\n    ) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation HistoryBrowserAddSensor($roomId: ID!) {\n    addRoomMember(\n      input: { roomId: $roomId, memberType: \"device\", memberId: \"0x00158d0004d5e6f7\" }\n    ) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation HistoryBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"): (typeof documents)["\n  mutation HistoryBrowserDeleteRoom($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EStateHistoryDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n"): (typeof documents)["\n  query E2EStateHistoryDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EStateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EStateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription E2EDeviceStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        temperature\n        humidity\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EDeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n"): (typeof documents)["\n  subscription E2EDeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EDeviceAdded {\n    deviceAdded {\n      id\n      friendlyName\n      type\n      source\n    }\n  }\n"): (typeof documents)["\n  subscription E2EDeviceAdded {\n    deviceAdded {\n      id\n      friendlyName\n      type\n      source\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EDeviceRemoved {\n    deviceRemoved\n  }\n"): (typeof documents)["\n  subscription E2EDeviceRemoved {\n    deviceRemoved\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EAutomationNodeActivated($automationId: ID) {\n    automationNodeActivated(automationId: $automationId) {\n      automationId\n      nodeId\n      active\n    }\n  }\n"): (typeof documents)["\n  subscription E2EAutomationNodeActivated($automationId: ID) {\n    automationNodeActivated(automationId: $automationId) {\n      automationId\n      nodeId\n      active\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription E2EDeviceStateChangedFiltered($deviceId: ID) {\n    deviceStateChanged(deviceId: $deviceId) {\n      deviceId\n      state {\n        on\n        brightness\n        temperature\n        humidity\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription E2EDeviceStateChangedFiltered($deviceId: ID) {\n    deviceStateChanged(deviceId: $deviceId) {\n      deviceId\n      state {\n        on\n        brightness\n        temperature\n        humidity\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2ESubscriptionsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n"): (typeof documents)["\n  query E2ESubscriptionsDevices {\n    devices {\n      id\n      name\n      friendlyName\n      type\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ESubscriptionsCreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      nodes {\n        id\n        type\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation E2ESubscriptionsCreateAutomation($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      id\n      name\n      nodes {\n        id\n        type\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ESubscriptionsDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n"): (typeof documents)["\n  mutation E2ESubscriptionsDeleteAutomation($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2ECreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      username\n      name\n      avatarPath\n      theme\n      hapticsEnabled\n    }\n  }\n"): (typeof documents)["\n  mutation E2ECreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      username\n      name\n      avatarPath\n      theme\n      hapticsEnabled\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n    updateCurrentUser(input: $input) {\n      id\n      name\n      theme\n      hapticsEnabled\n    }\n  }\n"): (typeof documents)["\n  mutation E2EUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n    updateCurrentUser(input: $input) {\n      id\n      name\n      theme\n      hapticsEnabled\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EDeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n"): (typeof documents)["\n  mutation E2EDeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation E2EResetPassword($id: ID!, $p: String!) {\n    resetUserPassword(id: $id, newPassword: $p)\n  }\n"): (typeof documents)["\n  mutation E2EResetPassword($id: ID!, $p: String!) {\n    resetUserPassword(id: $id, newPassword: $p)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EMe {\n    me {\n      id\n      username\n      name\n      theme\n      hapticsEnabled\n      avatarPath\n    }\n  }\n"): (typeof documents)["\n  query E2EMe {\n    me {\n      id\n      username\n      name\n      theme\n      hapticsEnabled\n      avatarPath\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EWebSocketRecoveryDeviceState($id: ID!) {\n    device(id: $id) {\n      state {\n        brightness\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EWebSocketRecoveryDeviceState($id: ID!) {\n    device(id: $id) {\n      state {\n        brightness\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EWebSocketRecoveryLogs {\n    logs(limit: 1000) {\n      message\n      attrs\n    }\n  }\n"): (typeof documents)["\n  query E2EWebSocketRecoveryLogs {\n    logs(limit: 1000) {\n      message\n      attrs\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EZigbeeMetadataReady($id: ID!) {\n    device(id: $id) {\n      zigbee2Mqtt {\n        ieeeAddress\n      }\n    }\n  }\n"): (typeof documents)["\n  query E2EZigbeeMetadataReady($id: ID!) {\n    device(id: $id) {\n      zigbee2Mqtt {\n        ieeeAddress\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query E2EMaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n    }\n  }\n"): (typeof documents)["\n  query E2EMaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Activity($filter: ActivityFilter) {\n    activity(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n"): (typeof documents)["\n  query Activity($filter: ActivityFilter) {\n    activity(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription ActivityStream($filter: ActivityFilter) {\n    activityStream(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription ActivityStream($filter: ActivityFilter) {\n    activityStream(filter: $filter) {\n      id\n      type\n      timestamp\n      payload\n      runId\n      target\n      source {\n        kind\n        id\n        name\n        type\n        roomId\n        roomName\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ActivityCatalog {\n    activityCatalog {\n      timezone\n      fields {\n        name\n        kind\n      }\n      sources {\n        kind\n        id\n        name\n        fields\n      }\n    }\n  }\n"): (typeof documents)["\n  query ActivityCatalog {\n    activityCatalog {\n      timezone\n      fields {\n        name\n        kind\n      }\n      sources {\n        kind\n        id\n        name\n        fields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ActivityReport(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $cursor: String\n  ) {\n    activityReport(filter: $filter, conditions: $conditions, cursor: $cursor) {\n      answer\n      href\n      since\n      until\n      count\n      transitions\n      matchingDevices\n      activeAtEnd\n      durationSeconds\n      minimum\n      maximum\n      incomplete\n      next\n      items {\n        id\n        deviceId\n        name\n        start\n        end\n        values {\n          field\n          value\n          maximum\n        }\n        carried\n        ongoing\n      }\n    }\n  }\n"): (typeof documents)["\n  query ActivityReport(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $cursor: String\n  ) {\n    activityReport(filter: $filter, conditions: $conditions, cursor: $cursor) {\n      answer\n      href\n      since\n      until\n      count\n      transitions\n      matchingDevices\n      activeAtEnd\n      durationSeconds\n      minimum\n      maximum\n      incomplete\n      next\n      items {\n        id\n        deviceId\n        name\n        start\n        end\n        values {\n          field\n          value\n          maximum\n        }\n        carried\n        ongoing\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AskActivity($question: String!, $selection: ID, $unit: String) {\n    askActivity(question: $question, selection: $selection, unit: $unit) {\n      href\n      clarification\n      choices {\n        kind\n        id\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation AskActivity($question: String!, $selection: ID, $unit: String) {\n    askActivity(question: $question, selection: $selection, unit: $unit) {\n      href\n      clarification\n      choices {\n        kind\n        id\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ChatAboutActivity(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $question: String\n    $clientId: ID!\n  ) {\n    chatAboutActivity(\n      filter: $filter\n      conditions: $conditions\n      question: $question\n      clientId: $clientId\n    ) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation ChatAboutActivity(\n    $filter: ActivityFilter!\n    $conditions: [ActivityCondition!]!\n    $question: String\n    $clientId: ID!\n  ) {\n    chatAboutActivity(\n      filter: $filter\n      conditions: $conditions\n      question: $question\n      clientId: $clientId\n    ) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AssistantConversationFields on AssistantConversation {\n    id\n    autoTitle\n    titleOverride\n    revision\n    updatedAt\n    forms {\n      id\n      runId\n      title\n      description\n      revision\n      fields {\n        key\n        kind\n        label\n        section\n        description\n        min\n        max\n        step\n        options\n        revision\n        value {\n          text\n          number\n          boolean\n          attachmentId\n        }\n      }\n    }\n    messages {\n      id\n      role\n      text\n      attachments {\n        id\n        name\n        mime\n      }\n      createdAt\n      runId\n    }\n    actions {\n      id\n      runId\n      status\n      title\n      description\n      buttonLabel\n      targets {\n        id\n        name\n        href\n      }\n      inputs {\n        path\n        label\n        required\n      }\n      needsConfirmation\n      result\n      hasPrivateResult\n    }\n    runs {\n      id\n      state\n      activity\n      model\n      startedAt\n      finishedAt\n    }\n  }\n"): (typeof documents)["\n  fragment AssistantConversationFields on AssistantConversation {\n    id\n    autoTitle\n    titleOverride\n    revision\n    updatedAt\n    forms {\n      id\n      runId\n      title\n      description\n      revision\n      fields {\n        key\n        kind\n        label\n        section\n        description\n        min\n        max\n        step\n        options\n        revision\n        value {\n          text\n          number\n          boolean\n          attachmentId\n        }\n      }\n    }\n    messages {\n      id\n      role\n      text\n      attachments {\n        id\n        name\n        mime\n      }\n      createdAt\n      runId\n    }\n    actions {\n      id\n      runId\n      status\n      title\n      description\n      buttonLabel\n      targets {\n        id\n        name\n        href\n      }\n      inputs {\n        path\n        label\n        required\n      }\n      needsConfirmation\n      result\n      hasPrivateResult\n    }\n    runs {\n      id\n      state\n      activity\n      model\n      startedAt\n      finishedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AssistantChatList {\n    assistantConversations {\n      id\n      autoTitle\n      titleOverride\n      revision\n      updatedAt\n    }\n    claudeConfig {\n      enabled\n      model\n      ready\n    }\n  }\n"): (typeof documents)["\n  query AssistantChatList {\n    assistantConversations {\n      id\n      autoTitle\n      titleOverride\n      revision\n      updatedAt\n    }\n    claudeConfig {\n      enabled\n      model\n      ready\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AssistantChatGet($id: ID!) {\n    assistantConversation(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  query AssistantChatGet($id: ID!) {\n    assistantConversation(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription AssistantChatWatch($id: ID!) {\n    assistantConversationChanged(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  subscription AssistantChatWatch($id: ID!) {\n    assistantConversationChanged(id: $id) {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatCreate {\n    createAssistantConversation {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AssistantChatCreate {\n    createAssistantConversation {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatRename($id: ID!, $title: String!) {\n    renameAssistantConversation(id: $id, title: $title) {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AssistantChatRename($id: ID!, $title: String!) {\n    renameAssistantConversation(id: $id, title: $title) {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatDelete($id: ID!) {\n    deleteAssistantConversation(id: $id)\n  }\n"): (typeof documents)["\n  mutation AssistantChatDelete($id: ID!) {\n    deleteAssistantConversation(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatSend($input: AssistantMessageInput!) {\n    sendAssistantMessage(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AssistantChatSend($input: AssistantMessageInput!) {\n    sendAssistantMessage(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatStop($id: ID!) {\n    stopAssistantRun(conversationId: $id)\n  }\n"): (typeof documents)["\n  mutation AssistantChatStop($id: ID!) {\n    stopAssistantRun(conversationId: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatRespond($input: AssistantActionResponseInput!) {\n    respondToAssistantAction(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AssistantChatRespond($input: AssistantActionResponseInput!) {\n    respondToAssistantAction(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription ApplicationChanged {\n    applicationChanged\n  }\n"): (typeof documents)["\n  subscription ApplicationChanged {\n    applicationChanged\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AssistantPrivateResult($conversationId: ID!, $actionId: ID!) {\n    assistantActionPrivateResult(conversationId: $conversationId, actionId: $actionId)\n  }\n"): (typeof documents)["\n  query AssistantPrivateResult($conversationId: ID!, $actionId: ID!) {\n    assistantActionPrivateResult(conversationId: $conversationId, actionId: $actionId)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssistantChatUpdateField($input: AssistantFieldUpdateInput!) {\n    updateAssistantField(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AssistantChatUpdateField($input: AssistantFieldUpdateInput!) {\n    updateAssistantField(input: $input) {\n      ...AssistantConversationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteAlarm($alarmId: ID!) {\n      deleteAlarm(alarmId: $alarmId)\n    }\n  "): (typeof documents)["\n    mutation DeleteAlarm($alarmId: ID!) {\n      deleteAlarm(alarmId: $alarmId)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation BatchDeleteAlarms($alarmIds: [ID!]!) {\n      batchDeleteAlarms(alarmIds: $alarmIds)\n    }\n  "): (typeof documents)["\n    mutation BatchDeleteAlarms($alarmIds: [ID!]!) {\n      batchDeleteAlarms(alarmIds: $alarmIds)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DashboardApplianceCardSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  "): (typeof documents)["\n    mutation DashboardApplianceCardSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query DashboardIntegrations {\n      integrations {\n        provider\n        kind\n        configured\n      }\n    }\n  "): (typeof documents)["\n    query DashboardIntegrations {\n      integrations {\n        provider\n        kind\n        configured\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeviceActionMenuSimulate($deviceId: ID!, $action: String!) {\n      simulateDeviceAction(deviceId: $deviceId, action: $action)\n    }\n  "): (typeof documents)["\n    mutation DeviceActionMenuSimulate($deviceId: ID!, $action: String!) {\n      simulateDeviceAction(deviceId: $deviceId, action: $action)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeviceRunCommand($deviceId: ID!, $capability: String!, $value: String!) {\n      runDeviceCommand(deviceId: $deviceId, capability: $capability, value: $value)\n    }\n  "): (typeof documents)["\n    mutation DeviceRunCommand($deviceId: ID!, $capability: String!, $value: String!) {\n      runDeviceCommand(deviceId: $deviceId, capability: $capability, value: $value)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeviceTableSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  "): (typeof documents)["\n    mutation DeviceTableSetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation MarkDevicesSeen($ids: [ID!]!) {\n      markDevicesSeen(ids: $ids)\n    }\n  "): (typeof documents)["\n    mutation MarkDevicesSeen($ids: [ID!]!) {\n      markDevicesSeen(ids: $ids)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query EffectRunTargetDrawerNativeSupport($name: String!) {\n      nativeEffectSupport(name: $name) {\n        deviceId\n        status\n      }\n    }\n  "): (typeof documents)["\n    query EffectRunTargetDrawerNativeSupport($name: String!) {\n      nativeEffectSupport(name: $name) {\n        deviceId\n        status\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription EffectRunTargetDrawerNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  "): (typeof documents)["\n    subscription EffectRunTargetDrawerNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query EffectTimelineEditorNativeOptions {\n      nativeEffectOptions {\n        name\n        displayName\n        confirmedDeviceCount\n        untestedDeviceCount\n        unsupportedDeviceCount\n      }\n    }\n  "): (typeof documents)["\n    query EffectTimelineEditorNativeOptions {\n      nativeEffectOptions {\n        name\n        displayName\n        confirmedDeviceCount\n        untestedDeviceCount\n        unsupportedDeviceCount\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription EffectTimelineNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  "): (typeof documents)["\n    subscription EffectTimelineNativeSupportChanged {\n      nativeEffectSupportChanged\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n              mutation SetGradient($target: CommandTargetInput!, $state: DeviceStateInput!) {\n                setTargetState(target: $target, state: $state)\n              }\n            "): (typeof documents)["\n              mutation SetGradient($target: CommandTargetInput!, $state: DeviceStateInput!) {\n                setTargetState(target: $target, state: $state)\n              }\n            "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GuestSessionCurrent {\n      currentGuest {\n        id\n        expiresAt\n      }\n    }\n  "): (typeof documents)["\n    query GuestSessionCurrent {\n      currentGuest {\n        id\n        expiresAt\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription GuestSessionChanged {\n      guestChanged {\n        kind\n        guest {\n          id\n          expiresAt\n        }\n      }\n    }\n  "): (typeof documents)["\n    subscription GuestSessionChanged {\n      guestChanged {\n        kind\n        guest {\n          id\n          expiresAt\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RetryIntegration($provider: String!) {\n      retryIntegration(provider: $provider)\n    }\n  "): (typeof documents)["\n    mutation RetryIntegration($provider: String!) {\n      retryIntegration(provider: $provider)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      subscription LightEffectPlayback($type: String!, $id: ID!) {\n        effectPlayback(targetType: $type, targetId: $id) {\n          effectId\n          nativeName\n        }\n      }\n    "): (typeof documents)["\n      subscription LightEffectPlayback($type: String!, $id: ID!) {\n        effectPlayback(targetType: $type, targetId: $id) {\n          effectId\n          nativeName\n        }\n      }\n    "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query MyPasskeys {\n      myPasskeys {\n        id\n        revision\n        name\n        rpId\n        createdAt\n        lastUsedAt\n      }\n    }\n  "): (typeof documents)["\n    query MyPasskeys {\n      myPasskeys {\n        id\n        revision\n        name\n        rpId\n        createdAt\n        lastUsedAt\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RenamePasskey($id: ID!, $expectedRevision: Int!, $name: String!) {\n      renamePasskey(id: $id, expectedRevision: $expectedRevision, name: $name) {\n        id\n        revision\n        name\n      }\n    }\n  "): (typeof documents)["\n    mutation RenamePasskey($id: ID!, $expectedRevision: Int!, $name: String!) {\n      renamePasskey(id: $id, expectedRevision: $expectedRevision, name: $name) {\n        id\n        revision\n        name\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation RemovePasskey($id: ID!, $expectedRevision: Int!, $proof: PasskeyProofInput!) {\n      removePasskey(id: $id, expectedRevision: $expectedRevision, proof: $proof)\n    }\n  "): (typeof documents)["\n    mutation RemovePasskey($id: ID!, $expectedRevision: Int!, $proof: PasskeyProofInput!) {\n      removePasskey(id: $id, expectedRevision: $expectedRevision, proof: $proof)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n          query IntegrationDevices($provider: String!) {\n            providerInventory(provider: $provider) {\n              autoAdd\n              revision\n              devices {\n                externalId\n                friendlyName\n                model\n                type\n                capabilities {\n                  name\n                  type\n                  label\n                  canSet\n                  canGet\n                  reportsValue\n                  valueMax\n                }\n                device {\n                  id\n                  revision\n                  name\n                  friendlyName\n                  disabled\n                  detached\n                  available\n                }\n              }\n            }\n          }\n        "): (typeof documents)["\n          query IntegrationDevices($provider: String!) {\n            providerInventory(provider: $provider) {\n              autoAdd\n              revision\n              devices {\n                externalId\n                friendlyName\n                model\n                type\n                capabilities {\n                  name\n                  type\n                  label\n                  canSet\n                  canGet\n                  reportsValue\n                  valueMax\n                }\n                device {\n                  id\n                  revision\n                  name\n                  friendlyName\n                  disabled\n                  detached\n                  available\n                }\n              }\n            }\n          }\n        "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n            mutation AddToHive($provider: String!, $ids: [ID!]!) {\n              addDevices(provider: $provider, ids: $ids)\n            }\n          "): (typeof documents)["\n            mutation AddToHive($provider: String!, $ids: [ID!]!) {\n              addDevices(provider: $provider, ids: $ids)\n            }\n          "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n          mutation InventoryRename($id: ID!, $input: UpdateDeviceInput!) {\n            updateDevice(id: $id, input: $input) {\n              id\n              revision\n              name\n            }\n          }\n        "): (typeof documents)["\n          mutation InventoryRename($id: ID!, $input: UpdateDeviceInput!) {\n            updateDevice(id: $id, input: $input) {\n              id\n              revision\n              name\n            }\n          }\n        "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n              mutation AutoAddDevices(\n                $provider: String!\n                $enabled: Boolean!\n                $expectedRevision: Int!\n              ) {\n                setProviderAutoAdd(\n                  provider: $provider\n                  enabled: $enabled\n                  expectedRevision: $expectedRevision\n                )\n              }\n            "): (typeof documents)["\n              mutation AutoAddDevices(\n                $provider: String!\n                $enabled: Boolean!\n                $expectedRevision: Int!\n              ) {\n                setProviderAutoAdd(\n                  provider: $provider\n                  enabled: $enabled\n                  expectedRevision: $expectedRevision\n                )\n              }\n            "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        query RemovalPreview($ids: [ID!]!) {\n          deviceRemovalImpact(ids: $ids) {\n            snapshot\n            names\n            dependencies\n          }\n        }\n      "): (typeof documents)["\n        query RemovalPreview($ids: [ID!]!) {\n          deviceRemovalImpact(ids: $ids) {\n            snapshot\n            names\n            dependencies\n          }\n        }\n      "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n            mutation PurgeIntegration(\n              $provider: String!\n              $confirmation: String!\n              $snapshot: String!\n            ) {\n              deleteIntegration(\n                provider: $provider\n                removeDevices: true\n                confirmation: $confirmation\n                snapshot: $snapshot\n              )\n            }\n          "): (typeof documents)["\n            mutation PurgeIntegration(\n              $provider: String!\n              $confirmation: String!\n              $snapshot: String!\n            ) {\n              deleteIntegration(\n                provider: $provider\n                removeDevices: true\n                confirmation: $confirmation\n                snapshot: $snapshot\n              )\n            }\n          "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n            mutation RemoveFromHive($ids: [ID!]!, $confirmation: String!, $snapshot: String!) {\n              removeDevices(ids: $ids, confirmation: $confirmation, snapshot: $snapshot)\n            }\n          "): (typeof documents)["\n            mutation RemoveFromHive($ids: [ID!]!, $confirmation: String!, $snapshot: String!) {\n              removeDevices(ids: $ids, confirmation: $confirmation, snapshot: $snapshot)\n            }\n          "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query SceneCreateVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n        minimumLightness\n        maximumLightness\n      }\n    }\n  "): (typeof documents)["\n    query SceneCreateVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n        minimumLightness\n        maximumLightness\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query SceneOutputRate {\n      zigbee2MqttConfig {\n        continuousCommandsPerSecond\n        activeContinuousDeviceIds\n      }\n    }\n  "): (typeof documents)["\n    query SceneOutputRate {\n      zigbee2MqttConfig {\n        continuousCommandsPerSecond\n        activeContinuousDeviceIds\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GuidedVibeChoices($input: GuidedVibeRoundInput!) {\n      guidedVibeRound(input: $input) {\n        round\n        canFinish\n        complete\n        options {\n          id\n          labelId\n          preview {\n            width\n            height\n            pixels {\n              r\n              g\n              b\n            }\n            swatches {\n              x\n              y\n              color {\n                r\n                g\n                b\n              }\n            }\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GuidedVibeChoices($input: GuidedVibeRoundInput!) {\n      guidedVibeRound(input: $input) {\n        round\n        canFinish\n        complete\n        options {\n          id\n          labelId\n          preview {\n            width\n            height\n            pixels {\n              r\n              g\n              b\n            }\n            swatches {\n              x\n              y\n              color {\n                r\n                g\n                b\n              }\n            }\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query SceneEditorVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n    }\n  "): (typeof documents)["\n    query SceneEditorVibePreview($input: PreviewVibeInput!) {\n      previewVibe(input: $input) {\n        preview {\n          width\n          height\n          pixels {\n            r\n            g\n            b\n          }\n          swatches {\n            x\n            y\n            color {\n              r\n              g\n              b\n            }\n          }\n        }\n        domain\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RunEffect($effectId: ID!, $targetType: String!, $targetId: ID!) {\n    runEffect(effectId: $effectId, targetType: $targetType, targetId: $targetId) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation RunEffect($effectId: ID!, $targetType: String!, $targetId: ID!) {\n    runEffect(effectId: $effectId, targetType: $targetType, targetId: $targetId) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RunNativeEffect($nativeName: String!, $targetType: String!, $targetId: ID!) {\n    runNativeEffect(nativeName: $nativeName, targetType: $targetType, targetId: $targetId) {\n      runId\n      devices {\n        deviceId\n        status\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation RunNativeEffect($nativeName: String!, $targetType: String!, $targetId: ID!) {\n    runNativeEffect(nativeName: $nativeName, targetType: $targetType, targetId: $targetId) {\n      runId\n      devices {\n        deviceId\n        status\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation StopLightEffect($targetType: String!, $targetId: ID!) {\n    stopEffect(targetType: $targetType, targetId: $targetId)\n  }\n"): (typeof documents)["\n  mutation StopLightEffect($targetType: String!, $targetId: ID!) {\n    stopEffect(targetType: $targetType, targetId: $targetId)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AutomationConfigFields on AutomationConfig {\n    trigger {\n      mode\n      deviceId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      eventValue\n      eventType\n      customExpr\n      endpointId\n      webhookFilters {\n        source\n        path\n        operator\n        value {\n          stringValue\n          numberValue\n          booleanValue\n          nullValue\n        }\n      }\n      scheduleSubmode\n      cronExpr\n      scheduleHour\n      scheduleMinute\n      scheduleSecond\n      scheduleWeekdays\n      scheduleIntervalValue\n      scheduleIntervalUnit\n      graceMs\n      cooldownMs\n      holdMs\n    }\n    condition {\n      negate\n      mode\n      afterHour\n      afterMinute\n      beforeHour\n      beforeMinute\n      weekdays\n      targetType\n      targetId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      customExpr\n    }\n    operator {\n      kind\n    }\n    action {\n      actionType\n      targetType\n      targetId\n      targetExpr {\n        connector\n        subject\n        op\n        values\n      }\n      payload {\n        roomIds\n        options {\n          suction\n          water\n          repeats\n        }\n        action\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        sceneId\n        scenes\n        effectId\n        nativeName\n        field\n        delta\n        mode\n        settings {\n          capability\n          booleanValue\n          numberValue\n          stringValue\n        }\n        alarmId\n        severity\n        kind\n        message\n      }\n    }\n    macro {\n      name\n      negate\n      arguments\n    }\n  }\n"): (typeof documents)["\n  fragment AutomationConfigFields on AutomationConfig {\n    trigger {\n      mode\n      deviceId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      eventValue\n      eventType\n      customExpr\n      endpointId\n      webhookFilters {\n        source\n        path\n        operator\n        value {\n          stringValue\n          numberValue\n          booleanValue\n          nullValue\n        }\n      }\n      scheduleSubmode\n      cronExpr\n      scheduleHour\n      scheduleMinute\n      scheduleSecond\n      scheduleWeekdays\n      scheduleIntervalValue\n      scheduleIntervalUnit\n      graceMs\n      cooldownMs\n      holdMs\n    }\n    condition {\n      negate\n      mode\n      afterHour\n      afterMinute\n      beforeHour\n      beforeMinute\n      weekdays\n      targetType\n      targetId\n      property\n      comparator\n      value {\n        stringValue\n        numberValue\n        booleanValue\n        nullValue\n      }\n      customExpr\n    }\n    operator {\n      kind\n    }\n    action {\n      actionType\n      targetType\n      targetId\n      targetExpr {\n        connector\n        subject\n        op\n        values\n      }\n      payload {\n        roomIds\n        options {\n          suction\n          water\n          repeats\n        }\n        action\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        sceneId\n        scenes\n        effectId\n        nativeName\n        field\n        delta\n        mode\n        settings {\n          capability\n          booleanValue\n          numberValue\n          stringValue\n        }\n        alarmId\n        severity\n        kind\n        message\n      }\n    }\n    macro {\n      name\n      negate\n      arguments\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment EffectClipConfigFields on EffectClipConfig {\n    setOnOff {\n      value\n    }\n    setBrightness {\n      value\n    }\n    setColor {\n      mode\n      rgb {\n        r\n        g\n        b\n      }\n      temp {\n        mireds\n      }\n    }\n    nativeEffect {\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment EffectClipConfigFields on EffectClipConfig {\n    setOnOff {\n      value\n    }\n    setBrightness {\n      value\n    }\n    setColor {\n      mode\n      rgb {\n        r\n        g\n        b\n      }\n      temp {\n        mireds\n      }\n    }\n    nativeEffect {\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AutomationAuthoringPreview($type: String!, $config: AutomationConfigInput!) {\n    automationNodePreview(type: $type, config: $config) {\n      expression\n      cron\n    }\n  }\n"): (typeof documents)["\n  query AutomationAuthoringPreview($type: String!, $config: AutomationConfigInput!) {\n    automationNodePreview(type: $type, config: $config) {\n      expression\n      cron\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SceneAuthoring($input: SceneAuthoringInput!) {\n    sceneAuthoring(input: $input) {\n      deviceId\n      lighting\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n  }\n"): (typeof documents)["\n  query SceneAuthoring($input: SceneAuthoringInput!) {\n    sceneAuthoring(input: $input) {\n      deviceId\n      lighting\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Automation($id: ID!) {\n    automation(id: $id) {\n      revision\n      id\n      name\n      icon\n      enabled\n      validation {\n        valid\n        issues {\n          code\n          path\n          nodeId\n          severity\n          message\n        }\n      }\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n        positionX\n        positionY\n        runtimeState\n        pendingUntil\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"): (typeof documents)["\n  query Automation($id: ID!) {\n    automation(id: $id) {\n      revision\n      id\n      name\n      icon\n      enabled\n      validation {\n        valid\n        issues {\n          code\n          path\n          nodeId\n          severity\n          message\n        }\n      }\n      definitions\n      nodes {\n        id\n        type\n        config {\n          ...AutomationConfigFields\n        }\n        positionX\n        positionY\n        runtimeState\n        pendingUntil\n      }\n      edges {\n        fromNodeId\n        toNodeId\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query EffectEdit($id: ID!) {\n    effect(id: $id) {\n      revision\n      id\n      name\n      icon\n      kind\n      nativeName\n      pattern {\n        stops {\n          position\n          color\n          brightness\n        }\n        motion\n        arrangement\n        angle\n        reverse\n        mirror\n        repeat\n        speed\n        width\n        brightness\n      }\n      loop\n      durationMs\n      requiredCapabilities\n      tracks {\n        id\n        index\n        name\n        clips {\n          id\n          startMs\n          transitionMinMs\n          transitionMaxMs\n          kind\n          config {\n            ...EffectClipConfigFields\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query EffectEdit($id: ID!) {\n    effect(id: $id) {\n      revision\n      id\n      name\n      icon\n      kind\n      nativeName\n      pattern {\n        stops {\n          position\n          color\n          brightness\n        }\n        motion\n        arrangement\n        angle\n        reverse\n        mirror\n        repeat\n        speed\n        width\n        brightness\n      }\n      loop\n      durationMs\n      requiredCapabilities\n      tracks {\n        id\n        index\n        name\n        clips {\n          id\n          startMs\n          transitionMinMs\n          transitionMaxMs\n          kind\n          config {\n            ...EffectClipConfigFields\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation MapPageSetDisplayColor($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      revision\n      id\n      displayColor\n      displayBrightness\n    }\n  }\n"): (typeof documents)["\n  mutation MapPageSetDisplayColor($id: ID!, $input: UpdateDeviceInput!) {\n    updateDevice(id: $id, input: $input) {\n      revision\n      id\n      displayColor\n      displayBrightness\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query MapNetworkTopologies {\n    networkTopologies {\n      provider\n      scannedAt\n      nodes {\n        id\n        deviceId\n        role\n      }\n      links {\n        source\n        target\n        kind\n        quality\n        stale\n      }\n    }\n  }\n"): (typeof documents)["\n  query MapNetworkTopologies {\n    networkTopologies {\n      provider\n      scannedAt\n      nodes {\n        id\n        deviceId\n        role\n      }\n      links {\n        source\n        target\n        kind\n        quality\n        stale\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription MapPageTopologyUpdated {\n    networkTopologyUpdated {\n      provider\n      scannedAt\n    }\n  }\n"): (typeof documents)["\n  subscription MapPageTopologyUpdated {\n    networkTopologyUpdated {\n      provider\n      scannedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription MapPageDeviceTx {\n    deviceStateChanged {\n      deviceId\n    }\n  }\n"): (typeof documents)["\n  subscription MapPageDeviceTx {\n    deviceStateChanged {\n      deviceId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription MapPageActionTx {\n    deviceActionFired {\n      deviceId\n    }\n  }\n"): (typeof documents)["\n  subscription MapPageActionTx {\n    deviceActionFired {\n      deviceId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query setupStatus {\n    setupStatus {\n      hasInitialUser\n    }\n  }\n"): (typeof documents)["\n  query setupStatus {\n    setupStatus {\n      hasInitialUser\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Me {\n    me {\n      revision\n      id\n      username\n      name\n      avatarPath\n      theme\n      timeFormat\n      temperatureUnit\n      hapticsEnabled\n      language\n      createdAt\n      mustChangePassword\n    }\n  }\n"): (typeof documents)["\n  query Me {\n    me {\n      revision\n      id\n      username\n      name\n      avatarPath\n      theme\n      timeFormat\n      temperatureUnit\n      hapticsEnabled\n      language\n      createdAt\n      mustChangePassword\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LocalizedNamesBootstrap {\n    localizedNameSets {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n    settings {\n      key\n      value\n    }\n  }\n"): (typeof documents)["\n  query LocalizedNamesBootstrap {\n    localizedNameSets {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n    settings {\n      key\n      value\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupCommandsSetTargetState($target: CommandTargetInput!, $state: DeviceStateInput!) {\n    setTargetState(target: $target, state: $state)\n  }\n"): (typeof documents)["\n  mutation GroupCommandsSetTargetState($target: CommandTargetInput!, $state: DeviceStateInput!) {\n    setTargetState(target: $target, state: $state)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BeginPasskeyLogin {\n    beginPasskeyLogin {\n      id\n      options\n    }\n  }\n"): (typeof documents)["\n  mutation BeginPasskeyLogin {\n    beginPasskeyLogin {\n      id\n      options\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BeginPasskeyVerification($removeId: ID) {\n    beginPasskeyVerification(removeId: $removeId) {\n      id\n      options\n    }\n  }\n"): (typeof documents)["\n  mutation BeginPasskeyVerification($removeId: ID) {\n    beginPasskeyVerification(removeId: $removeId) {\n      id\n      options\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation BeginPasskeyRegistration($proof: PasskeyProofInput!) {\n    beginPasskeyRegistration(proof: $proof) {\n      id\n      options\n    }\n  }\n"): (typeof documents)["\n  mutation BeginPasskeyRegistration($proof: PasskeyProofInput!) {\n    beginPasskeyRegistration(proof: $proof) {\n      id\n      options\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation FinishPasskeyRegistration($response: PasskeyResponseInput!, $name: String) {\n    finishPasskeyRegistration(response: $response, name: $name) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation FinishPasskeyRegistration($response: PasskeyResponseInput!, $name: String) {\n    finishPasskeyRegistration(response: $response, name: $name) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ActiveAlarms {\n    alarms {\n      id\n      latestRowId\n      severity\n      kind\n      message\n      messageCode\n      messageArguments\n      source\n      count\n      firstRaisedAt\n      lastRaisedAt\n    }\n  }\n"): (typeof documents)["\n  query ActiveAlarms {\n    alarms {\n      id\n      latestRowId\n      severity\n      kind\n      message\n      messageCode\n      messageArguments\n      source\n      count\n      firstRaisedAt\n      lastRaisedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription AlarmEvents {\n    alarmEvent {\n      kind\n      clearedAlarmId\n      alarm {\n        id\n        latestRowId\n        severity\n        kind\n        message\n        messageCode\n        messageArguments\n        source\n        count\n        firstRaisedAt\n        lastRaisedAt\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription AlarmEvents {\n    alarmEvent {\n      kind\n      clearedAlarmId\n      alarm {\n        id\n        latestRowId\n        severity\n        kind\n        message\n        messageCode\n        messageArguments\n        source\n        count\n        firstRaisedAt\n        lastRaisedAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AssistantAvailability {\n    integrations {\n      provider\n      configured\n      enabled\n    }\n  }\n"): (typeof documents)["\n  query AssistantAvailability {\n    integrations {\n      provider\n      configured\n      enabled\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AutomationFields on AutomationGraph {\n    revision\n    id\n    name\n    icon\n    enabled\n    lastFiredAt\n    nodes {\n      id\n      type\n      config {\n        ...AutomationConfigFields\n      }\n    }\n    edges {\n      fromNodeId\n      toNodeId\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment AutomationFields on AutomationGraph {\n    revision\n    id\n    name\n    icon\n    enabled\n    lastFiredAt\n    nodes {\n      id\n      type\n      config {\n        ...AutomationConfigFields\n      }\n    }\n    edges {\n      fromNodeId\n      toNodeId\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AutomationsStore {\n    automations {\n      ...AutomationFields\n    }\n  }\n"): (typeof documents)["\n  query AutomationsStore {\n    automations {\n      ...AutomationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AutomationsStoreCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AutomationsStoreCreate($input: CreateAutomationInput!) {\n    createAutomation(input: $input) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AutomationsStoreUpdate($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      application {\n        success\n      }\n      revision\n      ...AutomationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AutomationsStoreUpdate($id: ID!, $input: UpdateAutomationInput!) {\n    updateAutomation(id: $id, input: $input) {\n      application {\n        success\n      }\n      revision\n      ...AutomationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AutomationsStoreToggle($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n"): (typeof documents)["\n  mutation AutomationsStoreToggle($id: ID!, $enabled: Boolean!, $expectedRevision: Int!) {\n    toggleAutomation(id: $id, enabled: $enabled, expectedRevision: $expectedRevision) {\n      application {\n        success\n      }\n      ...AutomationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AutomationsStoreDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n      application {\n        success\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation AutomationsStoreDelete($id: ID!) {\n    deleteAutomation(id: $id) {\n      count\n      application {\n        success\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AutomationsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteAutomations(ids: $ids) {\n      count\n      application {\n        success\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation AutomationsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteAutomations(ids: $ids) {\n      count\n      application {\n        success\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CleaningTaskFields on CleaningTask {\n    id\n    scope\n    deviceId\n    mapId\n    roomIds\n    state\n    origin\n    elapsedMinutes\n    cleanedArea\n    error\n    createdAt\n    updatedAt\n    completedAt\n  }\n"): (typeof documents)["\n  fragment CleaningTaskFields on CleaningTask {\n    id\n    scope\n    deviceId\n    mapId\n    roomIds\n    state\n    origin\n    elapsedMinutes\n    cleanedArea\n    error\n    createdAt\n    updatedAt\n    completedAt\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CleaningMapFields on CleaningMap {\n    revision\n    id\n    name\n    width\n    height\n    origin {\n      x\n      y\n    }\n    metersPerPixel\n    rotation\n    robot {\n      x\n      y\n      angle\n    }\n    dock {\n      x\n      y\n      angle\n    }\n    layers {\n      kind\n      roomId\n      path\n    }\n    rooms {\n      id\n      name\n      x\n      y\n      area\n    }\n    areas {\n      kind\n      points {\n        x\n        y\n      }\n    }\n    walls {\n      x\n      y\n    }\n    path {\n      x\n      y\n    }\n  }\n"): (typeof documents)["\n  fragment CleaningMapFields on CleaningMap {\n    revision\n    id\n    name\n    width\n    height\n    origin {\n      x\n      y\n    }\n    metersPerPixel\n    rotation\n    robot {\n      x\n      y\n      angle\n    }\n    dock {\n      x\n      y\n      angle\n    }\n    layers {\n      kind\n      roomId\n      path\n    }\n    rooms {\n      id\n      name\n      x\n      y\n      area\n    }\n    areas {\n      kind\n      points {\n        x\n        y\n      }\n    }\n    walls {\n      x\n      y\n    }\n    path {\n      x\n      y\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CleaningRobotFields on CleaningDevice {\n    id: deviceId\n    deviceId\n    supported\n    controls {\n      action\n      enabled\n    }\n    model\n    modelId\n    manufacturer\n    status\n    battery\n    suction\n    water\n    elapsedMinutes\n    cleanedArea\n    progress\n    estimatedProgress\n    updatedAt\n    consumables {\n      name\n      percent\n      resettable\n    }\n    error\n    activeMapId\n    liveAt\n    mapError\n    maps {\n      id\n      name\n      revision\n    }\n    roomLinks {\n      mapId\n      mapRevision\n      revision\n      links {\n        roomId\n        areaId\n      }\n    }\n    activeTask {\n      ...CleaningTaskFields\n    }\n  }\n"): (typeof documents)["\n  fragment CleaningRobotFields on CleaningDevice {\n    id: deviceId\n    deviceId\n    supported\n    controls {\n      action\n      enabled\n    }\n    model\n    modelId\n    manufacturer\n    status\n    battery\n    suction\n    water\n    elapsedMinutes\n    cleanedArea\n    progress\n    estimatedProgress\n    updatedAt\n    consumables {\n      name\n      percent\n      resettable\n    }\n    error\n    activeMapId\n    liveAt\n    mapError\n    maps {\n      id\n      name\n      revision\n    }\n    roomLinks {\n      mapId\n      mapRevision\n      revision\n      links {\n        roomId\n        areaId\n      }\n    }\n    activeTask {\n      ...CleaningTaskFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CleaningStore {\n    cleaningDevices {\n      ...CleaningRobotFields\n    }\n  }\n"): (typeof documents)["\n  query CleaningStore {\n    cleaningDevices {\n      ...CleaningRobotFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription CleaningStoreChanged {\n    cleaningChanged\n  }\n"): (typeof documents)["\n  subscription CleaningStoreChanged {\n    cleaningChanged\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CleaningControl($deviceId: ID!, $action: CleaningAction!) {\n    controlCleaning(deviceId: $deviceId, action: $action)\n  }\n"): (typeof documents)["\n  mutation CleaningControl($deviceId: ID!, $action: CleaningAction!) {\n    controlCleaning(deviceId: $deviceId, action: $action)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CleaningPrepare($input: CleaningSelectionInput!) {\n    prepareCleaning(input: $input) {\n      scope\n      deviceId\n      mapId\n      roomIds\n      areaIds\n      revision\n      options {\n        suction\n        water\n        repeats\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CleaningPrepare($input: CleaningSelectionInput!) {\n    prepareCleaning(input: $input) {\n      scope\n      deviceId\n      mapId\n      roomIds\n      areaIds\n      revision\n      options {\n        suction\n        water\n        repeats\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CleaningStart($input: StartCleaningInput!) {\n    startCleaning(input: $input) {\n      ...CleaningTaskFields\n    }\n  }\n"): (typeof documents)["\n  mutation CleaningStart($input: StartCleaningInput!) {\n    startCleaning(input: $input) {\n      ...CleaningTaskFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CleaningDetails($id: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n  }\n"): (typeof documents)["\n  query CleaningDetails($id: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CleaningHistory($id: ID!, $before: String, $limit: Int!) {\n    cleaningHistory(deviceId: $id, before: $before, limit: $limit) {\n      ...CleaningTaskFields\n    }\n  }\n"): (typeof documents)["\n  query CleaningHistory($id: ID!, $before: String, $limit: Int!) {\n    cleaningHistory(deviceId: $id, before: $before, limit: $limit) {\n      ...CleaningTaskFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CleaningCalibrationFields on CleaningCalibration {\n    mapRotation\n    enabled\n    revision\n    valid\n    mapRevision\n    floorplanRevision\n    deviceId\n    mapId\n    floorplanId\n    anchors {\n      robot {\n        x\n        y\n      }\n      hive {\n        x\n        y\n      }\n    }\n    transform {\n      a\n      b\n      x\n      y\n    }\n  }\n"): (typeof documents)["\n  fragment CleaningCalibrationFields on CleaningCalibration {\n    mapRotation\n    enabled\n    revision\n    valid\n    mapRevision\n    floorplanRevision\n    deviceId\n    mapId\n    floorplanId\n    anchors {\n      robot {\n        x\n        y\n      }\n      hive {\n        x\n        y\n      }\n    }\n    transform {\n      a\n      b\n      x\n      y\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CleaningMapView($id: ID!, $mapId: ID!, $floorplanId: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n    cleaningCalibration(deviceId: $id, mapId: $mapId, floorplanId: $floorplanId) {\n      ...CleaningCalibrationFields\n    }\n  }\n"): (typeof documents)["\n  query CleaningMapView($id: ID!, $mapId: ID!, $floorplanId: ID!) {\n    cleaningDevice(deviceId: $id) {\n      maps {\n        ...CleaningMapFields\n      }\n      liveMap {\n        ...CleaningMapFields\n      }\n    }\n    cleaningCalibration(deviceId: $id, mapId: $mapId, floorplanId: $floorplanId) {\n      ...CleaningCalibrationFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query DevicesInit {\n    devices {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"): (typeof documents)["\n  query DevicesInit {\n    devices {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceStoreStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription DeviceStoreStateChanged {\n    deviceStateChanged {\n      deviceId\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceStoreAttributesChanged {\n    deviceAttributesChanged {\n      deviceId\n      values {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription DeviceStoreAttributesChanged {\n    deviceAttributesChanged {\n      deviceId\n      values {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n"): (typeof documents)["\n  subscription DeviceAvailabilityChanged {\n    deviceAvailabilityChanged {\n      deviceId\n      available\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceAdded {\n    deviceAdded {\n      revision\n      id\n      name\n      friendlyName\n      seen\n      disabled\n      detached\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription DeviceAdded {\n    deviceAdded {\n      revision\n      id\n      name\n      friendlyName\n      seen\n      disabled\n      detached\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceRemoved {\n    deviceRemoved\n  }\n"): (typeof documents)["\n  subscription DeviceRemoved {\n    deviceRemoved\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceStoreUpdated {\n    deviceUpdated {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription DeviceStoreUpdated {\n    deviceUpdated {\n      revision\n      id\n      name\n      icon\n      displayColor\n      displayBrightness\n      source\n      type\n      roles {\n        controlledLoad\n        contact\n      }\n      capabilities {\n        name\n        type\n        label\n        description\n        category\n        values\n        valueMin\n        valueMax\n        unit\n        reportsValue\n        canSet\n        canGet\n      }\n      available\n      disabled\n      detached\n      friendlyName\n      seen\n      lastSeen\n      state {\n        on\n        brightness\n        colorTemp\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n        cleaningStatus\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        temperature\n        humidity\n        pressure\n        illuminance\n        occupancy\n        presence\n        contact\n        orientation\n        devicePosture\n        linkQuality\n        battery\n        power\n        voltage\n        current\n        energy\n      }\n      attributes {\n        capability\n        booleanValue\n        numberValue\n        stringValue\n        sampledAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment EffectFields on Effect {\n    revision\n    id\n    name\n    source\n    icon\n    kind\n    nativeName\n    pattern {\n      stops {\n        position\n        color\n        brightness\n      }\n      motion\n      arrangement\n      angle\n      reverse\n      mirror\n      repeat\n      speed\n      width\n      brightness\n    }\n    loop\n    durationMs\n    requiredCapabilities\n    tracks {\n      id\n      clips {\n        id\n        config {\n          nativeEffect {\n            name\n          }\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment EffectFields on Effect {\n    revision\n    id\n    name\n    source\n    icon\n    kind\n    nativeName\n    pattern {\n      stops {\n        position\n        color\n        brightness\n      }\n      motion\n      arrangement\n      angle\n      reverse\n      mirror\n      repeat\n      speed\n      width\n      brightness\n    }\n    loop\n    durationMs\n    requiredCapabilities\n    tracks {\n      id\n      clips {\n        id\n        config {\n          nativeEffect {\n            name\n          }\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query EffectsStore {\n    effects {\n      ...EffectFields\n    }\n  }\n"): (typeof documents)["\n  query EffectsStore {\n    effects {\n      ...EffectFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation EffectsStoreCreate($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      ...EffectFields\n    }\n  }\n"): (typeof documents)["\n  mutation EffectsStoreCreate($input: CreateEffectInput!) {\n    createEffect(input: $input) {\n      ...EffectFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation EffectsStoreUpdate($input: UpdateEffectInput!) {\n    updateEffect(input: $input) {\n      revision\n      ...EffectFields\n    }\n  }\n"): (typeof documents)["\n  mutation EffectsStoreUpdate($input: UpdateEffectInput!) {\n    updateEffect(input: $input) {\n      revision\n      ...EffectFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation EffectsStoreDelete($id: ID!) {\n    deleteEffect(id: $id)\n  }\n"): (typeof documents)["\n  mutation EffectsStoreDelete($id: ID!) {\n    deleteEffect(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation EffectsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteEffects(ids: $ids)\n  }\n"): (typeof documents)["\n  mutation EffectsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteEffects(ids: $ids)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query DeviceEffectOptions {\n    nativeEffectOptions {\n      name\n      displayName\n      source\n      eligibleDeviceIds\n      confirmedDeviceCount\n      untestedDeviceCount\n      unsupportedDeviceCount\n    }\n  }\n"): (typeof documents)["\n  query DeviceEffectOptions {\n    nativeEffectOptions {\n      name\n      displayName\n      source\n      eligibleDeviceIds\n      confirmedDeviceCount\n      untestedDeviceCount\n      unsupportedDeviceCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription DeviceEffectSupportChanged {\n    nativeEffectSupportChanged\n  }\n"): (typeof documents)["\n  subscription DeviceEffectSupportChanged {\n    nativeEffectSupportChanged\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment FloorplanFields on Floorplan {\n    revision\n    id\n    name\n    vertices {\n      id\n      x\n      y\n    }\n    walls {\n      id\n      vertexA\n      vertexB\n      thickness\n      curveX\n      curveY\n    }\n    openings {\n      id\n      wallId\n      t\n      width\n      kind\n    }\n    doorBindings {\n      openingId\n      deviceId\n      hingeSide\n      swingSide\n    }\n    rooms {\n      id\n      name\n      roomId\n      vertexIds\n    }\n    placements {\n      path {\n        x\n        y\n      }\n      memberType\n      memberId\n      x\n      y\n    }\n    furniture {\n      id\n      kind\n      x\n      y\n      width\n      height\n      rotation\n      occluder\n    }\n  }\n"): (typeof documents)["\n  fragment FloorplanFields on Floorplan {\n    revision\n    id\n    name\n    vertices {\n      id\n      x\n      y\n    }\n    walls {\n      id\n      vertexA\n      vertexB\n      thickness\n      curveX\n      curveY\n    }\n    openings {\n      id\n      wallId\n      t\n      width\n      kind\n    }\n    doorBindings {\n      openingId\n      deviceId\n      hingeSide\n      swingSide\n    }\n    rooms {\n      id\n      name\n      roomId\n      vertexIds\n    }\n    placements {\n      path {\n        x\n        y\n      }\n      memberType\n      memberId\n      x\n      y\n    }\n    furniture {\n      id\n      kind\n      x\n      y\n      width\n      height\n      rotation\n      occluder\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query FloorplanStore {\n    floorplan {\n      ...FloorplanFields\n    }\n  }\n"): (typeof documents)["\n  query FloorplanStore {\n    floorplan {\n      ...FloorplanFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation FloorplanStoreUpdate($input: UpdateFloorplanInput!) {\n    updateFloorplan(input: $input) {\n      ...FloorplanFields\n    }\n  }\n"): (typeof documents)["\n  mutation FloorplanStoreUpdate($input: UpdateFloorplanInput!) {\n    updateFloorplan(input: $input) {\n      ...FloorplanFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment GroupFields on Group {\n    revision\n    id\n    name\n    friendlyName\n    source\n    removed\n    icon\n    tags\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment GroupFields on Group {\n    revision\n    id\n    name\n    friendlyName\n    source\n    removed\n    icon\n    tags\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GroupsStore {\n    groups {\n      ...GroupFields\n    }\n  }\n"): (typeof documents)["\n  query GroupsStore {\n    groups {\n      ...GroupFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription GroupsStoreChanged {\n    groupsChanged\n  }\n"): (typeof documents)["\n  subscription GroupsStoreChanged {\n    groupsChanged\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupsStoreCreate($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      ...GroupFields\n    }\n  }\n"): (typeof documents)["\n  mutation GroupsStoreCreate($input: CreateGroupInput!) {\n    createGroup(input: $input) {\n      ...GroupFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupsStoreUpdate($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      ...GroupFields\n    }\n  }\n"): (typeof documents)["\n  mutation GroupsStoreUpdate($id: ID!, $input: UpdateGroupInput!) {\n    updateGroup(id: $id, input: $input) {\n      ...GroupFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupsStoreDelete($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"): (typeof documents)["\n  mutation GroupsStoreDelete($id: ID!) {\n    deleteGroup(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteGroups(ids: $ids)\n  }\n"): (typeof documents)["\n  mutation GroupsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteGroups(ids: $ids)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupsStoreAddMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      ...GroupFields\n    }\n  }\n"): (typeof documents)["\n  mutation GroupsStoreAddMember($input: AddGroupMemberInput!) {\n    addGroupMember(input: $input) {\n      ...GroupFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GroupsStoreRemoveMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      ...GroupFields\n    }\n  }\n"): (typeof documents)["\n  mutation GroupsStoreRemoveMember($id: ID!) {\n    removeGroupMember(id: $id) {\n      ...GroupFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription IntegrationConnections {\n    integrationConnections {\n      provider\n      phase\n      failure\n      canRetry\n    }\n  }\n"): (typeof documents)["\n  subscription IntegrationConnections {\n    integrationConnections {\n      provider\n      phase\n      failure\n      canRetry\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query DashboardLocalizedNamesBootstrap {\n    dashboardLocalization {\n      localizedNameSets {\n        revision\n        entityType\n        entityId\n        sourceLanguage\n        translations {\n          language\n          value\n        }\n      }\n      defaultContentLanguage\n      translateStandardRoomNames\n    }\n  }\n"): (typeof documents)["\n  query DashboardLocalizedNamesBootstrap {\n    dashboardLocalization {\n      localizedNameSets {\n        revision\n        entityType\n        entityId\n        sourceLanguage\n        translations {\n          language\n          value\n        }\n      }\n      defaultContentLanguage\n      translateStandardRoomNames\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateLocalizedNameSet($input: LocalizedNameSetInput!) {\n    updateLocalizedNameSet(input: $input) {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateLocalizedNameSet($input: LocalizedNameSetInput!) {\n    updateLocalizedNameSet(input: $input) {\n      revision\n      entityType\n      entityId\n      sourceLanguage\n      translations {\n        language\n        value\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query MaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n      currentValue\n      targetValue\n      value\n      context\n      actionUrl\n      canComplete\n      device {\n        id\n        name\n        friendlyName\n        icon\n        type\n        available\n        disabled\n        detached\n        roles {\n          contact\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query MaintenanceTasks {\n    maintenanceTasks {\n      id\n      kind\n      currentValue\n      targetValue\n      value\n      context\n      actionUrl\n      canComplete\n      device {\n        id\n        name\n        friendlyName\n        icon\n        type\n        available\n        disabled\n        detached\n        roles {\n          contact\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CompleteMaintenanceTasks($ids: [ID!]!) {\n    completeMaintenanceTasks(ids: $ids) {\n      acceptedIds\n      skippedIds\n      failedIds\n    }\n  }\n"): (typeof documents)["\n  mutation CompleteMaintenanceTasks($ids: [ID!]!) {\n    completeMaintenanceTasks(ids: $ids) {\n      acceptedIds\n      skippedIds\n      failedIds\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription MaintenanceChanged {\n    maintenanceChanged\n  }\n"): (typeof documents)["\n  subscription MaintenanceChanged {\n    maintenanceChanged\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment RoomFields on Room {\n    revision\n    id\n    name\n    icon\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment RoomFields on Room {\n    revision\n    id\n    name\n    icon\n    members {\n      id\n      memberType\n      memberId\n    }\n    resolvedDevices {\n      id\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query RoomsStore {\n    rooms {\n      ...RoomFields\n    }\n  }\n"): (typeof documents)["\n  query RoomsStore {\n    rooms {\n      ...RoomFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RoomsStoreCreate($input: CreateRoomInput!) {\n    createRoom(input: $input) {\n      ...RoomFields\n    }\n  }\n"): (typeof documents)["\n  mutation RoomsStoreCreate($input: CreateRoomInput!) {\n    createRoom(input: $input) {\n      ...RoomFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RoomsStoreUpdate($id: ID!, $input: UpdateRoomInput!) {\n    updateRoom(id: $id, input: $input) {\n      ...RoomFields\n    }\n  }\n"): (typeof documents)["\n  mutation RoomsStoreUpdate($id: ID!, $input: UpdateRoomInput!) {\n    updateRoom(id: $id, input: $input) {\n      ...RoomFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RoomsStoreDelete($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"): (typeof documents)["\n  mutation RoomsStoreDelete($id: ID!) {\n    deleteRoom(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RoomsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteRooms(ids: $ids)\n  }\n"): (typeof documents)["\n  mutation RoomsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteRooms(ids: $ids)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RoomsStoreAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      ...RoomFields\n    }\n  }\n"): (typeof documents)["\n  mutation RoomsStoreAddMember($input: AddRoomMemberInput!) {\n    addRoomMember(input: $input) {\n      ...RoomFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RoomsStoreRemoveMember($id: ID!) {\n    removeRoomMember(id: $id) {\n      ...RoomFields\n    }\n  }\n"): (typeof documents)["\n  mutation RoomsStoreRemoveMember($id: ID!) {\n    removeRoomMember(id: $id) {\n      ...RoomFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment SceneFields on Scene {\n    incomplete\n    revision\n    id\n    name\n    icon\n    rooms {\n      id\n      name\n      icon\n    }\n    targets {\n      id\n      targetType\n      targetId\n      name\n      target {\n        ... on Device {\n          id\n          deviceName: name\n          friendlyName\n          type\n        }\n        ... on Group {\n          id\n          groupName: name\n          friendlyName\n          icon\n          removed\n        }\n        ... on Room {\n          id\n          name\n          icon\n        }\n      }\n      expression {\n        connector\n        subject\n        op\n        values\n      }\n    }\n    lighting {\n      patternId\n      dynamicSource {\n        domain\n        sourceKind\n        presetId\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n      overrides {\n        deviceId\n        kind\n        state {\n          zones {\n            hue\n            saturation\n            brightness\n            kelvin\n          }\n          on\n          brightness\n          colorTemp\n          color {\n            r\n            g\n            b\n            x\n            y\n          }\n          transition\n          targetTemperature\n          hvacMode\n          fanMode\n          swing\n        }\n        effectId\n        nativeEffectName\n      }\n    }\n    supportingStates {\n      deviceId\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n    preview {\n      width\n      height\n      pixels {\n        r\n        g\n        b\n      }\n      swatches {\n        x\n        y\n        color {\n          r\n          g\n          b\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n    activatedAt\n  }\n"): (typeof documents)["\n  fragment SceneFields on Scene {\n    incomplete\n    revision\n    id\n    name\n    icon\n    rooms {\n      id\n      name\n      icon\n    }\n    targets {\n      id\n      targetType\n      targetId\n      name\n      target {\n        ... on Device {\n          id\n          deviceName: name\n          friendlyName\n          type\n        }\n        ... on Group {\n          id\n          groupName: name\n          friendlyName\n          icon\n          removed\n        }\n        ... on Room {\n          id\n          name\n          icon\n        }\n      }\n      expression {\n        connector\n        subject\n        op\n        values\n      }\n    }\n    lighting {\n      patternId\n      dynamicSource {\n        domain\n        sourceKind\n        presetId\n        seed\n        brightness\n        movement\n        cycleSeconds\n      }\n      overrides {\n        deviceId\n        kind\n        state {\n          zones {\n            hue\n            saturation\n            brightness\n            kelvin\n          }\n          on\n          brightness\n          colorTemp\n          color {\n            r\n            g\n            b\n            x\n            y\n          }\n          transition\n          targetTemperature\n          hvacMode\n          fanMode\n          swing\n        }\n        effectId\n        nativeEffectName\n      }\n    }\n    supportingStates {\n      deviceId\n      state {\n        zones {\n          hue\n          saturation\n          brightness\n          kelvin\n        }\n        on\n        brightness\n        colorTemp\n        color {\n          r\n          g\n          b\n          x\n          y\n        }\n        transition\n        targetTemperature\n        hvacMode\n        fanMode\n        swing\n      }\n    }\n    preview {\n      width\n      height\n      pixels {\n        r\n        g\n        b\n      }\n      swatches {\n        x\n        y\n        color {\n          r\n          g\n          b\n        }\n      }\n    }\n    createdBy {\n      id\n      username\n      name\n    }\n    activatedAt\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ScenesStore {\n    scenes {\n      ...SceneFields\n    }\n  }\n"): (typeof documents)["\n  query ScenesStore {\n    scenes {\n      ...SceneFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ScenesStoreCreate($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      ...SceneFields\n    }\n  }\n"): (typeof documents)["\n  mutation ScenesStoreCreate($input: CreateSceneInput!) {\n    createScene(input: $input) {\n      ...SceneFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ScenesStoreUpdate($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      application {\n        success\n      }\n      ...SceneFields\n    }\n  }\n"): (typeof documents)["\n  mutation ScenesStoreUpdate($id: ID!, $input: UpdateSceneInput!) {\n    updateScene(id: $id, input: $input) {\n      application {\n        success\n      }\n      ...SceneFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ScenesStoreDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n"): (typeof documents)["\n  mutation ScenesStoreDelete($id: ID!) {\n    deleteScene(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ScenesStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteScenes(ids: $ids)\n  }\n"): (typeof documents)["\n  mutation ScenesStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteScenes(ids: $ids)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ScenesStoreApply($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n"): (typeof documents)["\n  mutation ScenesStoreApply($sceneId: ID!) {\n    applyScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ScenesStoreStop($sceneId: ID!) {\n    deactivateScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n"): (typeof documents)["\n  mutation ScenesStoreStop($sceneId: ID!) {\n    deactivateScene(sceneId: $sceneId) {\n      ...SceneFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription ScenesStoreActiveChanged {\n    sceneActiveChanged {\n      sceneId\n      activatedAt\n    }\n  }\n"): (typeof documents)["\n  subscription ScenesStoreActiveChanged {\n    sceneActiveChanged {\n      sceneId\n      activatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query StateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n"): (typeof documents)["\n  query StateHistory($filter: StateHistoryFilter!) {\n    stateHistory(filter: $filter) {\n      deviceId\n      field\n      valueType\n      points {\n        at\n        numberValue\n        booleanValue\n        textValue\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AggregatedStateHistory($filter: AggregatedStateHistoryFilter!) {\n    aggregatedStateHistory(filter: $filter) {\n      field\n      points {\n        at\n        value\n      }\n    }\n  }\n"): (typeof documents)["\n  query AggregatedStateHistory($filter: AggregatedStateHistoryFilter!) {\n    aggregatedStateHistory(filter: $filter) {\n      field\n      points {\n        at\n        value\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query VibeCatalog {\n    vibePresets {\n      id\n      category\n      domain\n      seed\n      brightness\n      movement\n      cycleSeconds\n      preview {\n        width\n        height\n        pixels {\n          r\n          g\n          b\n        }\n        swatches {\n          x\n          y\n          color {\n            r\n            g\n            b\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query VibeCatalog {\n    vibePresets {\n      id\n      category\n      domain\n      seed\n      brightness\n      movement\n      cycleSeconds\n      preview {\n        width\n        height\n        pixels {\n          r\n          g\n          b\n        }\n        swatches {\n          x\n          y\n          color {\n            r\n            g\n            b\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment WebhookEndpointFields on WebhookEndpoint {\n    revision\n    id\n    name\n    enabled\n    rateLimitCount\n    rateLimitWindowMs\n    createdAt\n    updatedAt\n    lastDeliveryAt\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment WebhookEndpointFields on WebhookEndpoint {\n    revision\n    id\n    name\n    enabled\n    rateLimitCount\n    rateLimitWindowMs\n    createdAt\n    updatedAt\n    lastDeliveryAt\n    createdBy {\n      id\n      username\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query WebhookEndpointsStore {\n    webhookEndpoints {\n      ...WebhookEndpointFields\n    }\n  }\n"): (typeof documents)["\n  query WebhookEndpointsStore {\n    webhookEndpoints {\n      ...WebhookEndpointFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation WebhookEndpointsStoreCreate($input: CreateWebhookEndpointInput!) {\n    createWebhookEndpoint(input: $input) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n"): (typeof documents)["\n  mutation WebhookEndpointsStoreCreate($input: CreateWebhookEndpointInput!) {\n    createWebhookEndpoint(input: $input) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation WebhookEndpointsStoreUpdate($id: ID!, $input: UpdateWebhookEndpointInput!) {\n    updateWebhookEndpoint(id: $id, input: $input) {\n      ...WebhookEndpointFields\n    }\n  }\n"): (typeof documents)["\n  mutation WebhookEndpointsStoreUpdate($id: ID!, $input: UpdateWebhookEndpointInput!) {\n    updateWebhookEndpoint(id: $id, input: $input) {\n      ...WebhookEndpointFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation WebhookEndpointsStoreRotate($id: ID!) {\n    rotateWebhookEndpointSecret(id: $id) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n"): (typeof documents)["\n  mutation WebhookEndpointsStoreRotate($id: ID!) {\n    rotateWebhookEndpointSecret(id: $id) {\n      endpoint {\n        ...WebhookEndpointFields\n      }\n      secretPath\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation WebhookEndpointsStoreDelete($id: ID!) {\n    deleteWebhookEndpoint(id: $id)\n  }\n"): (typeof documents)["\n  mutation WebhookEndpointsStoreDelete($id: ID!) {\n    deleteWebhookEndpoint(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation WebhookEndpointsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteWebhookEndpoints(ids: $ids)\n  }\n"): (typeof documents)["\n  mutation WebhookEndpointsStoreBatchDelete($ids: [ID!]!) {\n    batchDeleteWebhookEndpoints(ids: $ids)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription WebhookEndpointsStoreDeliveryRecorded {\n    webhookDeliveryRecorded {\n      id\n      endpointId\n      receivedAt\n    }\n  }\n"): (typeof documents)["\n  subscription WebhookEndpointsStoreDeliveryRecorded {\n    webhookDeliveryRecorded {\n      id\n      endpointId\n      receivedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query LayoutCurrentGuest {\n      currentGuest {\n        id\n        language\n      }\n    }\n  "): (typeof documents)["\n    query LayoutCurrentGuest {\n      currentGuest {\n        id\n        language\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation LayoutGuestAutoLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          language\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation LayoutGuestAutoLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          language\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation LayoutUpdateCurrentGuestLanguage($language: Language!) {\n      updateCurrentGuestLanguage(language: $language) {\n        id\n        language\n      }\n    }\n  "): (typeof documents)["\n    mutation LayoutUpdateCurrentGuestLanguage($language: Language!) {\n      updateCurrentGuestLanguage(language: $language) {\n        id\n        language\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query AuditHistory($filter: AuditFilter, $before: String) {\n      audit(filter: $filter, before: $before, limit: 50) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query AuditHistory($filter: AuditFilter, $before: String) {\n      audit(filter: $filter, before: $before, limit: 50) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription AuditLive($filter: AuditFilter, $after: String!) {\n      auditStream(filter: $filter, after: $after) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    subscription AuditLive($filter: AuditFilter, $after: String!) {\n      auditStream(filter: $filter, after: $after) {\n        cursor\n        hasMore\n        resetRequired\n        entries {\n          id\n          details\n          operationId\n          parentOperationId\n          runId\n          actionId\n          timestamp\n          entityType\n          entityId\n          entityName\n          action\n          actorId\n          actorName\n          source\n          operation\n          status\n          conversationId\n          proposed\n          before\n          after\n          changes {\n            path\n            before\n            after\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AutomationEditUpdate($id: ID!, $input: UpdateAutomationInput!) {\n      updateAutomation(id: $id, input: $input) {\n        application {\n          success\n        }\n        revision\n        id\n        name\n        icon\n        enabled\n        validation {\n          valid\n          issues {\n            code\n            path\n            nodeId\n            severity\n            message\n          }\n        }\n        definitions\n        nodes {\n          id\n          type\n          config {\n            ...AutomationConfigFields\n          }\n          positionX\n          positionY\n          runtimeState\n          pendingUntil\n        }\n        edges {\n          fromNodeId\n          toNodeId\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation AutomationEditUpdate($id: ID!, $input: UpdateAutomationInput!) {\n      updateAutomation(id: $id, input: $input) {\n        application {\n          success\n        }\n        revision\n        id\n        name\n        icon\n        enabled\n        validation {\n          valid\n          issues {\n            code\n            path\n            nodeId\n            severity\n            message\n          }\n        }\n        definitions\n        nodes {\n          id\n          type\n          config {\n            ...AutomationConfigFields\n          }\n          positionX\n          positionY\n          runtimeState\n          pendingUntil\n        }\n        edges {\n          fromNodeId\n          toNodeId\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation AutomationEditFireTrigger($automationId: ID!, $nodeId: ID!) {\n      fireAutomationTrigger(automationId: $automationId, nodeId: $nodeId)\n    }\n  "): (typeof documents)["\n    mutation AutomationEditFireTrigger($automationId: ID!, $nodeId: ID!) {\n      fireAutomationTrigger(automationId: $automationId, nodeId: $nodeId)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query AutomationEditEffects {\n      effects {\n        id\n        name\n      }\n      nativeEffectOptions {\n        name\n        displayName\n      }\n    }\n  "): (typeof documents)["\n    query AutomationEditEffects {\n      effects {\n        id\n        name\n      }\n      nativeEffectOptions {\n        name\n        displayName\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query AutomationEditGroupReference($id: ID!) {\n      group(id: $id) {\n        id\n        name\n        friendlyName\n        source\n        removed\n        members {\n          id\n          memberType\n          memberId\n        }\n      }\n    }\n  "): (typeof documents)["\n    query AutomationEditGroupReference($id: ID!) {\n      group(id: $id) {\n        id\n        name\n        friendlyName\n        source\n        removed\n        members {\n          id\n          memberType\n          memberId\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription AutomationEditNodeActivated($automationId: ID) {\n      automationNodeActivated(automationId: $automationId) {\n        automationId\n        nodeId\n        active\n        pendingUntil\n      }\n    }\n  "): (typeof documents)["\n    subscription AutomationEditNodeActivated($automationId: ID) {\n      automationNodeActivated(automationId: $automationId) {\n        automationId\n        nodeId\n        active\n        pendingUntil\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation completeFirstPasswordChange($newPassword: String!) {\n      completeFirstPasswordChange(newPassword: $newPassword)\n    }\n  "): (typeof documents)["\n    mutation completeFirstPasswordChange($newPassword: String!) {\n      completeFirstPasswordChange(newPassword: $newPassword)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation SetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  "): (typeof documents)["\n    mutation SetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {\n      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeviceDetailSetConfiguration(\n      $deviceId: ID!\n      $settings: [DeviceAttributeValueInput!]!\n    ) {\n      setDeviceConfiguration(deviceId: $deviceId, settings: $settings)\n    }\n  "): (typeof documents)["\n    mutation DeviceDetailSetConfiguration(\n      $deviceId: ID!\n      $settings: [DeviceAttributeValueInput!]!\n    ) {\n      setDeviceConfiguration(deviceId: $deviceId, settings: $settings)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeviceDetailUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  "): (typeof documents)["\n    mutation DeviceDetailUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {\n      updateDevice(id: $id, input: $input) {\n        revision\n        id\n        name\n        icon\n        roles {\n          controlledLoad\n          contact\n        }\n        disabled\n        friendlyName\n        seen\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query DeviceDetail($id: ID!) {\n      zigbee2MqttConfig {\n        frontendUrl\n      }\n      device(id: $id) {\n        revision\n        id\n        source\n        image {\n          version\n        }\n        zigbee2Mqtt {\n          networkType\n          ieeeAddress\n          addressVendor\n          networkAddress\n          supported\n          interviewState\n          interviewCompleted\n          interviewing\n          description\n          manufacturer\n          modelId\n          powerSource\n          softwareBuildId\n          dateCode\n          definitionUrl\n          definition {\n            model\n            vendor\n            description\n            source\n            icon\n            supportsOta\n          }\n          ota {\n            state\n            installedVersion\n            latestVersion\n            progress\n          }\n          bridgeInfo {\n            adapterType\n            firmwareVersion\n            channel\n            panId\n            extendedPanId\n            zigbee2MqttVersion\n            zigbee2MqttCommit\n            zigbeeHerdsmanVersion\n            zigbeeHerdsmanConvertersVersion\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query DeviceDetail($id: ID!) {\n      zigbee2MqttConfig {\n        frontendUrl\n      }\n      device(id: $id) {\n        revision\n        id\n        source\n        image {\n          version\n        }\n        zigbee2Mqtt {\n          networkType\n          ieeeAddress\n          addressVendor\n          networkAddress\n          supported\n          interviewState\n          interviewCompleted\n          interviewing\n          description\n          manufacturer\n          modelId\n          powerSource\n          softwareBuildId\n          dateCode\n          definitionUrl\n          definition {\n            model\n            vendor\n            description\n            source\n            icon\n            supportsOta\n          }\n          ota {\n            state\n            installedVersion\n            latestVersion\n            progress\n          }\n          bridgeInfo {\n            adapterType\n            firmwareVersion\n            channel\n            panId\n            extendedPanId\n            zigbee2MqttVersion\n            zigbee2MqttCommit\n            zigbeeHerdsmanVersion\n            zigbeeHerdsmanConvertersVersion\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query DeviceZigbeeDocumentation($id: ID!) {\n      device(id: $id) {\n        zigbee2Mqtt {\n          documentation {\n            sourceUrl\n            lastCheckedAt\n            model\n            vendor\n            description\n            exposes\n            batteryType\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query DeviceZigbeeDocumentation($id: ID!) {\n      device(id: $id) {\n        zigbee2Mqtt {\n          documentation {\n            sourceUrl\n            lastCheckedAt\n            model\n            vendor\n            description\n            exposes\n            batteryType\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation EffectEditUpdate($input: UpdateEffectInput!) {\n      updateEffect(input: $input) {\n        revision\n        id\n        name\n        icon\n        loop\n        durationMs\n        requiredCapabilities\n        pattern {\n          stops {\n            position\n            color\n            brightness\n          }\n          motion\n          arrangement\n          angle\n          reverse\n          mirror\n          repeat\n          speed\n          width\n          brightness\n        }\n        tracks {\n          id\n          index\n          name\n          clips {\n            id\n            startMs\n            transitionMinMs\n            transitionMaxMs\n            kind\n            config {\n              ...EffectClipConfigFields\n            }\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation EffectEditUpdate($input: UpdateEffectInput!) {\n      updateEffect(input: $input) {\n        revision\n        id\n        name\n        icon\n        loop\n        durationMs\n        requiredCapabilities\n        pattern {\n          stops {\n            position\n            color\n            brightness\n          }\n          motion\n          arrangement\n          angle\n          reverse\n          mirror\n          repeat\n          speed\n          width\n          brightness\n        }\n        tracks {\n          id\n          index\n          name\n          clips {\n            id\n            startMs\n            transitionMinMs\n            transitionMaxMs\n            kind\n            config {\n              ...EffectClipConfigFields\n            }\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query IntegrationsPage {\n      integrations {\n        provider\n        name\n        configured\n        deviceCount\n        connection {\n          provider\n          phase\n          failure\n          canRetry\n        }\n      }\n    }\n  "): (typeof documents)["\n    query IntegrationsPage {\n      integrations {\n        provider\n        name\n        configured\n        deviceCount\n        connection {\n          provider\n          phase\n          failure\n          canRetry\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DeleteIntegration($provider: String!) {\n      deleteIntegration(provider: $provider)\n    }\n  "): (typeof documents)["\n    mutation DeleteIntegration($provider: String!) {\n      deleteIntegration(provider: $provider)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query ClaudeIntegrationConfig {\n      managedCredentials {\n        claudeToken\n      }\n      claudeConfig {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  "): (typeof documents)["\n    query ClaudeIntegrationConfig {\n      managedCredentials {\n        claudeToken\n      }\n      claudeConfig {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ClaudeIntegrationSave($input: ClaudeConfigInput!, $expectedRevision: Int!) {\n      updateClaudeConfig(input: $input, expectedRevision: $expectedRevision) {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  "): (typeof documents)["\n    mutation ClaudeIntegrationSave($input: ClaudeConfigInput!, $expectedRevision: Int!) {\n      updateClaudeConfig(input: $input, expectedRevision: $expectedRevision) {\n        revision\n        token\n        enabled\n        model\n        ready\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ClaudeIntegrationTest($input: ClaudeConfigInput!) {\n      testClaudeConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "): (typeof documents)["\n    mutation ClaudeIntegrationTest($input: ClaudeConfigInput!) {\n      testClaudeConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ClaudeIntegrationModels($token: String!) {\n      discoverClaudeModels(token: $token) {\n        id\n        name\n        resolvedModel\n      }\n    }\n  "): (typeof documents)["\n    mutation ClaudeIntegrationModels($token: String!) {\n      discoverClaudeModels(token: $token) {\n        id\n        name\n        resolvedModel\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query DreameSettings {\n      managedCredentials {\n        dreamePassword\n      }\n      dreameConfig {\n        revision\n        email\n        password\n        region\n        enabled\n      }\n    }\n  "): (typeof documents)["\n    query DreameSettings {\n      managedCredentials {\n        dreamePassword\n      }\n      dreameConfig {\n        revision\n        email\n        password\n        region\n        enabled\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DreameSettingsSave($input: DreameConfigInput!, $expectedRevision: Int!) {\n      updateDreameConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          email\n          password\n          region\n          enabled\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation DreameSettingsSave($input: DreameConfigInput!, $expectedRevision: Int!) {\n      updateDreameConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          email\n          password\n          region\n          enabled\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DreameSettingsTest($input: DreameConfigInput!) {\n      testDreameConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "): (typeof documents)["\n    mutation DreameSettingsTest($input: DreameConfigInput!) {\n      testDreameConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DreameSettingsDiagnostics {\n      readDreameDiagnostics {\n        authenticated\n        completedAt\n        reads {\n          name\n          json\n          error\n        }\n        devices {\n          id\n          name\n          model\n          reads {\n            name\n            json\n            error\n          }\n          properties {\n            name\n            siid\n            piid\n            value\n            code\n          }\n          maps {\n            ...CleaningMapFields\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation DreameSettingsDiagnostics {\n      readDreameDiagnostics {\n        authenticated\n        completedAt\n        reads {\n          name\n          json\n          error\n        }\n        devices {\n          id\n          name\n          model\n          reads {\n            name\n            json\n            error\n          }\n          properties {\n            name\n            siid\n            piid\n            value\n            code\n          }\n          maps {\n            ...CleaningMapFields\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation CleaningOverlaySave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        revision\n        enabled\n      }\n    }\n  "): (typeof documents)["\n    mutation CleaningOverlaySave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        revision\n        enabled\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation CleaningAlignmentSave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        ...CleaningCalibrationFields\n      }\n    }\n  "): (typeof documents)["\n    mutation CleaningAlignmentSave($input: CleaningCalibrationInput!) {\n      updateCleaningCalibration(input: $input) {\n        ...CleaningCalibrationFields\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation CleaningRoomLinksSave($input: CleaningRoomLinksInput!) {\n      updateCleaningRoomLinks(input: $input) {\n        mapId\n        mapRevision\n        revision\n        links {\n          roomId\n          areaId\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation CleaningRoomLinksSave($input: CleaningRoomLinksInput!) {\n      updateCleaningRoomLinks(input: $input) {\n        mapId\n        mapRevision\n        revision\n        links {\n          roomId\n          areaId\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n        query LifxSettings {\n          lifxConfig {\n            revision\n            enabled\n            addresses\n          }\n        }\n      "): (typeof documents)["\n        query LifxSettings {\n          lifxConfig {\n            revision\n            enabled\n            addresses\n          }\n        }\n      "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n              mutation LifxScan {\n                refreshLifx\n              }\n            "): (typeof documents)["\n              mutation LifxScan {\n                refreshLifx\n              }\n            "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n          mutation SaveLifx($enabled: Boolean!, $addresses: [String!]!, $expectedRevision: Int!) {\n            updateLifxConfig(\n              expectedRevision: $expectedRevision\n              enabled: $enabled\n              addresses: $addresses\n            ) {\n              revision\n              enabled\n              addresses\n            }\n          }\n        "): (typeof documents)["\n          mutation SaveLifx($enabled: Boolean!, $addresses: [String!]!, $expectedRevision: Int!) {\n            updateLifxConfig(\n              expectedRevision: $expectedRevision\n              enabled: $enabled\n              addresses: $addresses\n            ) {\n              revision\n              enabled\n              addresses\n            }\n          }\n        "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query TuyaConfigPage {\n      managedCredentials {\n        tuyaAccessSecret\n      }\n      tuyaConfig {\n        revision\n        accessId\n        accessSecret\n        region\n        enabled\n      }\n    }\n  "): (typeof documents)["\n    query TuyaConfigPage {\n      managedCredentials {\n        tuyaAccessSecret\n      }\n      tuyaConfig {\n        revision\n        accessId\n        accessSecret\n        region\n        enabled\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateTuyaConfig($input: TuyaConfigInput!, $expectedRevision: Int!) {\n      updateTuyaConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          accessId\n          accessSecret\n          region\n          enabled\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateTuyaConfig($input: TuyaConfigInput!, $expectedRevision: Int!) {\n      updateTuyaConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          accessId\n          accessSecret\n          region\n          enabled\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation TestTuyaConnection($input: TuyaConfigInput!) {\n      testTuyaConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "): (typeof documents)["\n    mutation TestTuyaConnection($input: TuyaConfigInput!) {\n      testTuyaConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation SyncTuyaDevices {\n      syncTuyaDevices {\n        id\n      }\n    }\n  "): (typeof documents)["\n    mutation SyncTuyaDevices {\n      syncTuyaDevices {\n        id\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Zigbee2MqttConfigPage {\n      managedCredentials {\n        mqttPassword\n      }\n      zigbee2MqttConfig {\n        revision\n        broker\n        brokerIp\n        frontendUrl\n        username\n        password\n        transport\n        enabled\n        scanScheduleEnabled\n        scanHour\n        scanMinute\n        scanStartedAt\n        interactiveCommandsPerSecond\n        continuousCommandsPerSecond\n      }\n    }\n  "): (typeof documents)["\n    query Zigbee2MqttConfigPage {\n      managedCredentials {\n        mqttPassword\n      }\n      zigbee2MqttConfig {\n        revision\n        broker\n        brokerIp\n        frontendUrl\n        username\n        password\n        transport\n        enabled\n        scanScheduleEnabled\n        scanHour\n        scanMinute\n        scanStartedAt\n        interactiveCommandsPerSecond\n        continuousCommandsPerSecond\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateZigbee2MqttConfig($input: Zigbee2MqttConfigInput!, $expectedRevision: Int!) {\n      updateZigbee2MqttConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          broker\n          brokerIp\n          frontendUrl\n          username\n          password\n          transport\n          enabled\n          scanScheduleEnabled\n          scanHour\n          scanMinute\n          scanStartedAt\n          interactiveCommandsPerSecond\n          continuousCommandsPerSecond\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateZigbee2MqttConfig($input: Zigbee2MqttConfigInput!, $expectedRevision: Int!) {\n      updateZigbee2MqttConfig(input: $input, expectedRevision: $expectedRevision) {\n        config {\n          revision\n          broker\n          brokerIp\n          frontendUrl\n          username\n          password\n          transport\n          enabled\n          scanScheduleEnabled\n          scanHour\n          scanMinute\n          scanStartedAt\n          interactiveCommandsPerSecond\n          continuousCommandsPerSecond\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation TestZigbee2MqttConnection($input: Zigbee2MqttConfigInput!) {\n      testZigbee2MqttConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "): (typeof documents)["\n    mutation TestZigbee2MqttConnection($input: Zigbee2MqttConfigInput!) {\n      testZigbee2MqttConnection(input: $input) {\n        success\n        code\n        diagnostic\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ScanZigbee2MqttNetwork {\n      scanZigbee2MqttNetwork\n    }\n  "): (typeof documents)["\n    mutation ScanZigbee2MqttNetwork {\n      scanZigbee2MqttNetwork\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Zigbee2MqttScanState {\n      zigbee2MqttConfig {\n        revision\n        scanStartedAt\n      }\n      networkTopologies {\n        provider\n        scannedAt\n      }\n    }\n  "): (typeof documents)["\n    query Zigbee2MqttScanState {\n      zigbee2MqttConfig {\n        revision\n        scanStartedAt\n      }\n      networkTopologies {\n        provider\n        scannedAt\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription Zigbee2MqttScanUpdates($provider: String) {\n      networkTopologyUpdated(provider: $provider) {\n        provider\n        scannedAt\n        nodeCount\n        linkCount\n      }\n    }\n  "): (typeof documents)["\n    subscription Zigbee2MqttScanUpdates($provider: String) {\n      networkTopologyUpdated(provider: $provider) {\n        provider\n        scannedAt\n        nodeCount\n        linkCount\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation DiscoverMqttBrokers {\n      discoverMqttBrokers {\n        available\n        brokers {\n          name\n          host\n          address\n          port\n          transport\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation DiscoverMqttBrokers {\n      discoverMqttBrokers {\n        available\n        brokers {\n          name\n          host\n          address\n          port\n          transport\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    fragment SignedIn on AuthPayload {\n      token\n      user {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  "): (typeof documents)["\n    fragment SignedIn on AuthPayload {\n      token\n      user {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation login($input: LoginInput!) {\n      login(input: $input) {\n        ...SignedIn\n      }\n    }\n  "): (typeof documents)["\n    mutation login($input: LoginInput!) {\n      login(input: $input) {\n        ...SignedIn\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation FinishPasskeyLogin($response: PasskeyResponseInput!) {\n      finishPasskeyLogin(response: $response) {\n        ...SignedIn\n      }\n    }\n  "): (typeof documents)["\n    mutation FinishPasskeyLogin($response: PasskeyResponseInput!) {\n      finishPasskeyLogin(response: $response) {\n        ...SignedIn\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation GuestLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          name\n          language\n          expiresAt\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation GuestLogin($name: String!) {\n      guestLogin(name: $name) {\n        token\n        guest {\n          id\n          name\n          language\n          expiresAt\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Logs($limit: Int) {\n      logs(limit: $limit) {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  "): (typeof documents)["\n    query Logs($limit: Int) {\n      logs(limit: $limit) {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription LogStream {\n      logStream {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  "): (typeof documents)["\n    subscription LogStream {\n      logStream {\n        timestamp\n        level\n        message\n        attrs\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ProfileUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n      updateCurrentUser(input: $input) {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  "): (typeof documents)["\n    mutation ProfileUpdateCurrentUser($input: UpdateCurrentUserInput!) {\n      updateCurrentUser(input: $input) {\n        revision\n        id\n        username\n        name\n        avatarPath\n        theme\n        timeFormat\n        temperatureUnit\n        hapticsEnabled\n        language\n        createdAt\n        mustChangePassword\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ProfileChangePassword($input: ChangePasswordInput!) {\n      changePassword(input: $input)\n    }\n  "): (typeof documents)["\n    mutation ProfileChangePassword($input: ChangePasswordInput!) {\n      changePassword(input: $input)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation ProfileForceLogoutAll {\n      forceLogoutAllSessions\n    }\n  "): (typeof documents)["\n    mutation ProfileForceLogoutAll {\n      forceLogoutAllSessions\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query SceneEditorEffects {\n      effects {\n        id\n        name\n        icon\n        kind\n        nativeName\n        loop\n        requiredCapabilities\n      }\n    }\n  "): (typeof documents)["\n    query SceneEditorEffects {\n      effects {\n        id\n        name\n        icon\n        kind\n        nativeName\n        loop\n        requiredCapabilities\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Settings {\n      settings {\n        revision\n        key\n        value\n      }\n    }\n  "): (typeof documents)["\n    query Settings {\n      settings {\n        revision\n        key\n        value\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n      updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n        revision\n        application {\n          success\n        }\n        key\n        value\n      }\n    }\n  "): (typeof documents)["\n    mutation UpdateSetting($key: String!, $value: String!, $expectedRevision: Int!) {\n      updateSetting(key: $key, value: $value, expectedRevision: $expectedRevision) {\n        revision\n        application {\n          success\n        }\n        key\n        value\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation createInitialUser($input: CreateInitialUserInput!) {\n      createInitialUser(input: $input) {\n        token\n        user {\n          id\n          username\n          name\n        }\n      }\n    }\n  "): (typeof documents)["\n    mutation createInitialUser($input: CreateInitialUserInput!) {\n      createInitialUser(input: $input) {\n        token\n        user {\n          id\n          username\n          name\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query AccountsList {\n      users {\n        id\n        username\n        name\n        avatarPath\n      }\n      guests {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  "): (typeof documents)["\n    query AccountsList {\n      users {\n        id\n        username\n        name\n        avatarPath\n      }\n      guests {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UsersCreate($input: CreateUserInput!) {\n      createUser(input: $input) {\n        id\n        username\n        name\n        avatarPath\n      }\n    }\n  "): (typeof documents)["\n    mutation UsersCreate($input: CreateUserInput!) {\n      createUser(input: $input) {\n        id\n        username\n        name\n        avatarPath\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UsersDelete($id: ID!) {\n      deleteUser(id: $id)\n    }\n  "): (typeof documents)["\n    mutation UsersDelete($id: ID!) {\n      deleteUser(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UsersBatchDelete($ids: [ID!]!) {\n      batchDeleteUsers(ids: $ids)\n    }\n  "): (typeof documents)["\n    mutation UsersBatchDelete($ids: [ID!]!) {\n      batchDeleteUsers(ids: $ids)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation UsersResetPassword($id: ID!, $newPassword: String!) {\n      resetUserPassword(id: $id, newPassword: $newPassword)\n    }\n  "): (typeof documents)["\n    mutation UsersResetPassword($id: ID!, $newPassword: String!) {\n      resetUserPassword(id: $id, newPassword: $newPassword)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation GuestsCreate($input: CreateGuestInput!) {\n      createGuest(input: $input) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  "): (typeof documents)["\n    mutation GuestsCreate($input: CreateGuestInput!) {\n      createGuest(input: $input) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation GuestsExtend($id: ID!, $durationMinutes: Int!) {\n      extendGuest(id: $id, durationMinutes: $durationMinutes) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  "): (typeof documents)["\n    mutation GuestsExtend($id: ID!, $durationMinutes: Int!) {\n      extendGuest(id: $id, durationMinutes: $durationMinutes) {\n        id\n        name\n        language\n        expiresAt\n        createdAt\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation GuestsDelete($id: ID!) {\n      deleteGuest(id: $id)\n    }\n  "): (typeof documents)["\n    mutation GuestsDelete($id: ID!) {\n      deleteGuest(id: $id)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    mutation GuestsBatchDelete($ids: [ID!]!) {\n      batchDeleteGuests(ids: $ids)\n    }\n  "): (typeof documents)["\n    mutation GuestsBatchDelete($ids: [ID!]!) {\n      batchDeleteGuests(ids: $ids)\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query WebhookDetailDeliveries($endpointId: ID!, $limit: Int) {\n      webhookDeliveries(endpointId: $endpointId, limit: $limit) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  "): (typeof documents)["\n    query WebhookDetailDeliveries($endpointId: ID!, $limit: Int) {\n      webhookDeliveries(endpointId: $endpointId, limit: $limit) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    subscription WebhookDetailDeliveryRecorded($endpointId: ID) {\n      webhookDeliveryRecorded(endpointId: $endpointId) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  "): (typeof documents)["\n    subscription WebhookDetailDeliveryRecorded($endpointId: ID) {\n      webhookDeliveryRecorded(endpointId: $endpointId) {\n        id\n        endpointId\n        receivedAt\n        outcome\n        httpStatus\n        clientIp\n        userAgent\n        contentType\n        bodySize\n        body\n        durationMs\n        requestId\n        queryKeys\n        headerNames\n      }\n    }\n  "];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;
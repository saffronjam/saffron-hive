/* eslint-disable */
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Activity_AdvancedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Automation_FiredInputs */
/** @typedef {{}} Activity_Automation_Fired_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Command_ConfirmedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Command_FailedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Command_SentInputs */
/** @typedef {{ name: NonNullable<unknown>, action: NonNullable<unknown> }} Activity_Device_ActionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Device_Action_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Device_AddedInputs */
/** @typedef {{}} Activity_Device_Added_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Device_OfflineInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Device_OnlineInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Device_RemovedInputs */
/** @typedef {{}} Activity_Device_Removed_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Device_State_ChangedInputs */
/** @typedef {{}} Activity_EmptyInputs */
/** @typedef {{}} Activity_Event_Automation_FiredInputs */
/** @typedef {{}} Activity_Event_AvailabilityInputs */
/** @typedef {{}} Activity_Event_Command_ConfirmedInputs */
/** @typedef {{}} Activity_Event_Command_FailedInputs */
/** @typedef {{}} Activity_Event_Command_SentInputs */
/** @typedef {{}} Activity_Event_Device_ActionInputs */
/** @typedef {{}} Activity_Event_Device_AddedInputs */
/** @typedef {{}} Activity_Event_Device_RemovedInputs */
/** @typedef {{}} Activity_Event_Node_ActivatedInputs */
/** @typedef {{}} Activity_Event_Scene_AppliedInputs */
/** @typedef {{}} Activity_Event_State_ChangedInputs */
/** @typedef {{}} Activity_Event_Webhook_ReceivedInputs */
/** @typedef {{}} Activity_Filter_CapabilityInputs */
/** @typedef {{}} Activity_Filter_DeviceInputs */
/** @typedef {{}} Activity_Filter_RoomInputs */
/** @typedef {{}} Activity_Filter_TypeInputs */
/** @typedef {{}} Activity_Generic_AutomationInputs */
/** @typedef {{}} Activity_Generic_DeviceInputs */
/** @typedef {{}} Activity_MessageInputs */
/** @typedef {{}} Activity_No_MatchInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Node_ActivatedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Node_DeactivatedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Node_PendingInputs */
/** @typedef {{}} Activity_PayloadInputs */
/** @typedef {{}} Activity_Query_AddInputs */
/** @typedef {{}} Activity_Query_AgentInputs */
/** @typedef {{}} Activity_Query_AnyInputs */
/** @typedef {{}} Activity_Query_AskInputs */
/** @typedef {{}} Activity_Query_Ask_ErrorInputs */
/** @typedef {{}} Activity_Query_CarriedInputs */
/** @typedef {{}} Activity_Query_Changed_ToInputs */
/** @typedef {{}} Activity_Query_ChatInputs */
/** @typedef {{}} Activity_Query_ChooseInputs */
/** @typedef {{}} Activity_Query_ComparisonInputs */
/** @typedef {{}} Activity_Query_Device_SearchInputs */
/** @typedef {{}} Activity_Query_EndedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Activity_Query_EventsInputs */
/** @typedef {{}} Activity_Query_FieldInputs */
/** @typedef {{}} Activity_Query_Filters_ClearInputs */
/** @typedef {{}} Activity_Query_GteInputs */
/** @typedef {{}} Activity_Query_HigherInputs */
/** @typedef {{}} Activity_Query_IsInputs */
/** @typedef {{}} Activity_Query_Is_NotInputs */
/** @typedef {{ name: NonNullable<unknown>, value: NonNullable<unknown>, time: NonNullable<unknown> }} Activity_Query_Last_ChangeInputs */
/** @typedef {{ name: NonNullable<unknown>, time: NonNullable<unknown> }} Activity_Query_Last_OffInputs */
/** @typedef {{ name: NonNullable<unknown>, time: NonNullable<unknown> }} Activity_Query_Last_OnInputs */
/** @typedef {{}} Activity_Query_LowerInputs */
/** @typedef {{}} Activity_Query_LteInputs */
/** @typedef {{}} Activity_Query_NoneInputs */
/** @typedef {{}} Activity_Query_None_PartialInputs */
/** @typedef {{}} Activity_Query_OngoingInputs */
/** @typedef {{ duration: NonNullable<unknown>, transitions: NonNullable<unknown> }} Activity_Query_OpenInputs */
/** @typedef {{ duration: NonNullable<unknown>, count: NonNullable<unknown> }} Activity_Query_PeriodsInputs */
/** @typedef {{ count: NonNullable<unknown> }} Activity_Query_ReadingsInputs */
/** @typedef {{}} Activity_Query_StartedInputs */
/** @typedef {{}} Activity_Query_TodayInputs */
/** @typedef {{}} Activity_Query_WeekInputs */
/** @typedef {{}} Activity_Query_YesterdayInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Scene_AppliedInputs */
/** @typedef {{}} Activity_Scene_Applied_GenericInputs */
/** @typedef {{}} Activity_SearchInputs */
/** @typedef {{ count: NonNullable<unknown> }} Activity_Since_DaysInputs */
/** @typedef {{}} Activity_Since_HourInputs */
/** @typedef {{ count: NonNullable<unknown> }} Activity_Since_HoursInputs */
/** @typedef {{ count: NonNullable<unknown> }} Activity_Since_MinutesInputs */
/** @typedef {{}} Activity_TimeInputs */
/** @typedef {{}} Activity_Type_ActionInputs */
/** @typedef {{}} Activity_Type_AddedInputs */
/** @typedef {{}} Activity_Type_AutomationInputs */
/** @typedef {{}} Activity_Type_AvailabilityInputs */
/** @typedef {{}} Activity_Type_CommandInputs */
/** @typedef {{}} Activity_Type_NodeInputs */
/** @typedef {{}} Activity_Type_RemovedInputs */
/** @typedef {{}} Activity_Type_SceneInputs */
/** @typedef {{}} Activity_Type_StateInputs */
/** @typedef {{}} Activity_Type_WebhookInputs */
/** @typedef {{}} Activity_UnknownInputs */
/** @typedef {{ name: NonNullable<unknown> }} Activity_Webhook_ReceivedInputs */
/** @typedef {{}} Activity_Webhook_Received_GenericInputs */
/** @typedef {{ name: NonNullable<unknown>, value: NonNullable<unknown> }} Alarm_Battery_LowInputs */
/** @typedef {{}} Alarm_Broker_DisconnectedInputs */
/** @typedef {{ name: NonNullable<unknown>, task: NonNullable<unknown> }} Alarm_Cleaning_DueInputs */
/** @typedef {{ name: NonNullable<unknown>, task: NonNullable<unknown> }} Alarm_Cleaning_SoonInputs */
/** @typedef {{ name: NonNullable<unknown> }} Alarm_Device_UnavailableInputs */
/** @typedef {{ value: NonNullable<unknown>, threshold: NonNullable<unknown> }} Alarm_Disk_LowInputs */
/** @typedef {{ value: NonNullable<unknown>, threshold: NonNullable<unknown> }} Alarm_Memory_HighInputs */
/** @typedef {{}} Alarm_Multiple_RaisedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Alarm_New_CountInputs */
/** @typedef {{ id: NonNullable<unknown> }} Alarm_Toast_DescriptionInputs */
/** @typedef {{}} Alarm_Unknown_SystemInputs */
/** @typedef {{}} Alarms_Column_CountInputs */
/** @typedef {{}} Alarms_Column_Last_RaisedInputs */
/** @typedef {{}} Alarms_Column_MessageInputs */
/** @typedef {{}} Alarms_Delete_AriaInputs */
/** @typedef {{}} Alarms_Delete_Auto_DescriptionInputs */
/** @typedef {{}} Alarms_Delete_DescriptionInputs */
/** @typedef {{}} Alarms_Delete_Many_DescriptionInputs */
/** @typedef {{ count: NonNullable<unknown> }} Alarms_Delete_Many_TitleInputs */
/** @typedef {{}} Alarms_Delete_TitleInputs */
/** @typedef {{}} Alarms_EmptyInputs */
/** @typedef {{}} Alarms_Filter_KindInputs */
/** @typedef {{}} Alarms_Filter_SeverityInputs */
/** @typedef {{}} Alarms_Filter_SinceInputs */
/** @typedef {{}} Alarms_Filter_SourceInputs */
/** @typedef {{}} Alarms_Kind_AutoInputs */
/** @typedef {{}} Alarms_Kind_One_ShotInputs */
/** @typedef {{}} Alarms_No_MatchInputs */
/** @typedef {{}} Alarms_SearchInputs */
/** @typedef {{ id: NonNullable<unknown> }} Alarms_SelectInputs */
/** @typedef {{ severity: NonNullable<unknown> }} Alarms_Severity_AriaInputs */
/** @typedef {{}} Alarms_Severity_HighInputs */
/** @typedef {{}} Alarms_Severity_LowInputs */
/** @typedef {{}} Alarms_Severity_MediumInputs */
/** @typedef {{}} Alarms_TitleInputs */
/** @typedef {{}} Assistant_AcknowledgeInputs */
/** @typedef {{}} Assistant_AttachInputs */
/** @typedef {{}} Assistant_ClassifyingInputs */
/** @typedef {{}} Assistant_CompletedInputs */
/** @typedef {{}} Assistant_ConfigureInputs */
/** @typedef {{}} Assistant_ContinueInputs */
/** @typedef {{}} Assistant_ControlsInputs */
/** @typedef {{}} Assistant_DeleteInputs */
/** @typedef {{}} Assistant_Delete_DescriptionInputs */
/** @typedef {{}} Assistant_DescriptionInputs */
/** @typedef {{}} Assistant_DisabledInputs */
/** @typedef {{}} Assistant_EmptyInputs */
/** @typedef {{}} Assistant_ErrorInputs */
/** @typedef {{}} Assistant_ExecutingInputs */
/** @typedef {{}} Assistant_FailedInputs */
/** @typedef {{}} Assistant_HintInputs */
/** @typedef {{}} Assistant_HistoryInputs */
/** @typedef {{}} Assistant_Image_LimitInputs */
/** @typedef {{}} Assistant_Image_SizeInputs */
/** @typedef {{}} Assistant_InterruptedInputs */
/** @typedef {{}} Assistant_Name_HintInputs */
/** @typedef {{}} Assistant_NewInputs */
/** @typedef {{}} Assistant_PlaceholderInputs */
/** @typedef {{}} Assistant_Private_InputInputs */
/** @typedef {{}} Assistant_QueuedInputs */
/** @typedef {{}} Assistant_ReadingInputs */
/** @typedef {{}} Assistant_RejectInputs */
/** @typedef {{}} Assistant_RejectedInputs */
/** @typedef {{}} Assistant_Remove_ImageInputs */
/** @typedef {{}} Assistant_RenameInputs */
/** @typedef {{}} Assistant_Reply_FailedInputs */
/** @typedef {{}} Assistant_RetryingInputs */
/** @typedef {{}} Assistant_RevealInputs */
/** @typedef {{}} Assistant_SendInputs */
/** @typedef {{}} Assistant_Send_FailedInputs */
/** @typedef {{}} Assistant_StaleInputs */
/** @typedef {{}} Assistant_StopInputs */
/** @typedef {{}} Assistant_StoppedInputs */
/** @typedef {{}} Assistant_ThinkingInputs */
/** @typedef {{}} Assistant_TitleInputs */
/** @typedef {{}} Assistant_Upload_ImageInputs */
/** @typedef {{}} Assistant_WaitingInputs */
/** @typedef {{}} Assistant_WritingInputs */
/** @typedef {{}} Audit_ActionInputs */
/** @typedef {{}} Audit_Action_Noun_AlarmInputs */
/** @typedef {{}} Audit_Action_Noun_AlarmsInputs */
/** @typedef {{}} Audit_Action_Noun_AutomationInputs */
/** @typedef {{}} Audit_Action_Noun_Automation_EdgeInputs */
/** @typedef {{}} Audit_Action_Noun_Automation_NodeInputs */
/** @typedef {{}} Audit_Action_Noun_AutomationsInputs */
/** @typedef {{}} Audit_Action_Noun_AvatarInputs */
/** @typedef {{}} Audit_Action_Noun_Claude_ConnectionInputs */
/** @typedef {{}} Audit_Action_Noun_Claude_ModelsInputs */
/** @typedef {{}} Audit_Action_Noun_Claude_SettingsInputs */
/** @typedef {{}} Audit_Action_Noun_CleaningInputs */
/** @typedef {{}} Audit_Action_Noun_Cleaning_PlanInputs */
/** @typedef {{}} Audit_Action_Noun_DeviceInputs */
/** @typedef {{}} Audit_Action_Noun_Device_ActionInputs */
/** @typedef {{}} Audit_Action_Noun_Device_CommandInputs */
/** @typedef {{}} Audit_Action_Noun_Device_SettingsInputs */
/** @typedef {{}} Audit_Action_Noun_Device_StateInputs */
/** @typedef {{}} Audit_Action_Noun_DevicesInputs */
/** @typedef {{}} Audit_Action_Noun_Dreame_ConnectionInputs */
/** @typedef {{}} Audit_Action_Noun_Dreame_DiagnosticsInputs */
/** @typedef {{}} Audit_Action_Noun_Dreame_SettingsInputs */
/** @typedef {{}} Audit_Action_Noun_EffectInputs */
/** @typedef {{}} Audit_Action_Noun_Effect_ClipInputs */
/** @typedef {{}} Audit_Action_Noun_Effect_TrackInputs */
/** @typedef {{}} Audit_Action_Noun_EffectsInputs */
/** @typedef {{}} Audit_Action_Noun_FloorplanInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_Door_BindingInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_FurnitureInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_OpeningInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_PlacementInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_RoomInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_VertexInputs */
/** @typedef {{}} Audit_Action_Noun_Floorplan_WallInputs */
/** @typedef {{}} Audit_Action_Noun_FloorplansInputs */
/** @typedef {{}} Audit_Action_Noun_GroupInputs */
/** @typedef {{}} Audit_Action_Noun_Group_MemberInputs */
/** @typedef {{}} Audit_Action_Noun_Group_MembersInputs */
/** @typedef {{}} Audit_Action_Noun_Group_TagInputs */
/** @typedef {{}} Audit_Action_Noun_GroupsInputs */
/** @typedef {{}} Audit_Action_Noun_GuestInputs */
/** @typedef {{}} Audit_Action_Noun_Guest_AccessInputs */
/** @typedef {{}} Audit_Action_Noun_Guest_LanguageInputs */
/** @typedef {{}} Audit_Action_Noun_Guest_Sign_InInputs */
/** @typedef {{}} Audit_Action_Noun_GuestsInputs */
/** @typedef {{}} Audit_Action_Noun_IntegrationInputs */
/** @typedef {{}} Audit_Action_Noun_IntegrationsInputs */
/** @typedef {{}} Audit_Action_Noun_Lifx_DevicesInputs */
/** @typedef {{}} Audit_Action_Noun_Lifx_SettingsInputs */
/** @typedef {{}} Audit_Action_Noun_LightingInputs */
/** @typedef {{}} Audit_Action_Noun_Maintenance_TaskInputs */
/** @typedef {{}} Audit_Action_Noun_Maintenance_TasksInputs */
/** @typedef {{}} Audit_Action_Noun_Network_ScanInputs */
/** @typedef {{}} Audit_Action_Noun_OperationInputs */
/** @typedef {{}} Audit_Action_Noun_PasskeyInputs */
/** @typedef {{}} Audit_Action_Noun_Passkey_Sign_InInputs */
/** @typedef {{}} Audit_Action_Noun_Passkey_VerificationInputs */
/** @typedef {{}} Audit_Action_Noun_PasswordInputs */
/** @typedef {{}} Audit_Action_Noun_ProfileInputs */
/** @typedef {{}} Audit_Action_Noun_RoomInputs */
/** @typedef {{}} Audit_Action_Noun_Room_MemberInputs */
/** @typedef {{}} Audit_Action_Noun_Room_MembersInputs */
/** @typedef {{}} Audit_Action_Noun_RoomsInputs */
/** @typedef {{}} Audit_Action_Noun_SceneInputs */
/** @typedef {{}} Audit_Action_Noun_Scene_LightingInputs */
/** @typedef {{}} Audit_Action_Noun_Scene_OverrideInputs */
/** @typedef {{}} Audit_Action_Noun_Scene_TargetInputs */
/** @typedef {{}} Audit_Action_Noun_ScenesInputs */
/** @typedef {{}} Audit_Action_Noun_Seen_DevicesInputs */
/** @typedef {{}} Audit_Action_Noun_SessionsInputs */
/** @typedef {{}} Audit_Action_Noun_SettingInputs */
/** @typedef {{}} Audit_Action_Noun_SettingsInputs */
/** @typedef {{}} Audit_Action_Noun_Sign_InInputs */
/** @typedef {{}} Audit_Action_Noun_TranslationInputs */
/** @typedef {{}} Audit_Action_Noun_TranslationsInputs */
/** @typedef {{}} Audit_Action_Noun_Tuya_ConnectionInputs */
/** @typedef {{}} Audit_Action_Noun_Tuya_DevicesInputs */
/** @typedef {{}} Audit_Action_Noun_Tuya_SettingsInputs */
/** @typedef {{}} Audit_Action_Noun_UserInputs */
/** @typedef {{}} Audit_Action_Noun_UsersInputs */
/** @typedef {{}} Audit_Action_Noun_Vacuum_AlignmentInputs */
/** @typedef {{}} Audit_Action_Noun_Vacuum_CommandInputs */
/** @typedef {{}} Audit_Action_Noun_Vacuum_LinksInputs */
/** @typedef {{}} Audit_Action_Noun_WebhookInputs */
/** @typedef {{}} Audit_Action_Noun_Webhook_SecretInputs */
/** @typedef {{}} Audit_Action_Noun_WebhooksInputs */
/** @typedef {{}} Audit_Action_Noun_Zigbee_ConnectionInputs */
/** @typedef {{}} Audit_Action_Noun_Zigbee_SettingsInputs */
/** @typedef {{ verb: NonNullable<unknown>, noun: NonNullable<unknown> }} Audit_Action_PhraseInputs */
/** @typedef {{}} Audit_Action_Verb_AddedInputs */
/** @typedef {{}} Audit_Action_Verb_AppliedInputs */
/** @typedef {{}} Audit_Action_Verb_AttemptedInputs */
/** @typedef {{}} Audit_Action_Verb_ChangedInputs */
/** @typedef {{}} Audit_Action_Verb_CompletedInputs */
/** @typedef {{}} Audit_Action_Verb_ConfirmedInputs */
/** @typedef {{}} Audit_Action_Verb_CreatedInputs */
/** @typedef {{}} Audit_Action_Verb_DeactivatedInputs */
/** @typedef {{}} Audit_Action_Verb_DeletedInputs */
/** @typedef {{}} Audit_Action_Verb_DisabledInputs */
/** @typedef {{}} Audit_Action_Verb_DiscoveredInputs */
/** @typedef {{}} Audit_Action_Verb_EnabledInputs */
/** @typedef {{}} Audit_Action_Verb_EndedInputs */
/** @typedef {{}} Audit_Action_Verb_ExtendedInputs */
/** @typedef {{}} Audit_Action_Verb_MarkedInputs */
/** @typedef {{}} Audit_Action_Verb_PreparedInputs */
/** @typedef {{}} Audit_Action_Verb_RaisedInputs */
/** @typedef {{}} Audit_Action_Verb_RanInputs */
/** @typedef {{}} Audit_Action_Verb_RemovedInputs */
/** @typedef {{}} Audit_Action_Verb_RequestedInputs */
/** @typedef {{}} Audit_Action_Verb_ResetInputs */
/** @typedef {{}} Audit_Action_Verb_RestoredInputs */
/** @typedef {{}} Audit_Action_Verb_RotatedInputs */
/** @typedef {{}} Audit_Action_Verb_SentInputs */
/** @typedef {{}} Audit_Action_Verb_SetInputs */
/** @typedef {{}} Audit_Action_Verb_SimulatedInputs */
/** @typedef {{}} Audit_Action_Verb_StartedInputs */
/** @typedef {{}} Audit_Action_Verb_StoppedInputs */
/** @typedef {{}} Audit_Action_Verb_SummarizedInputs */
/** @typedef {{}} Audit_Action_Verb_SupersededInputs */
/** @typedef {{}} Audit_Action_Verb_SyncedInputs */
/** @typedef {{}} Audit_Action_Verb_TestedInputs */
/** @typedef {{}} Audit_Action_Verb_ToggledInputs */
/** @typedef {{}} Audit_Action_Verb_TriggeredInputs */
/** @typedef {{}} Audit_Action_Verb_UpdatedInputs */
/** @typedef {{}} Audit_ActorInputs */
/** @typedef {{}} Audit_ActualInputs */
/** @typedef {{}} Audit_AfterInputs */
/** @typedef {{}} Audit_BeforeInputs */
/** @typedef {{}} Audit_ConversationInputs */
/** @typedef {{}} Audit_EmptyInputs */
/** @typedef {{}} Audit_EntityInputs */
/** @typedef {{}} Audit_JsonInputs */
/** @typedef {{}} Audit_Json_DetailsInputs */
/** @typedef {{ count: NonNullable<unknown> }} Audit_NewInputs */
/** @typedef {{}} Audit_No_ChangeInputs */
/** @typedef {{}} Audit_OperationInputs */
/** @typedef {{}} Audit_ParentInputs */
/** @typedef {{}} Audit_PropertyInputs */
/** @typedef {{}} Audit_ProposedInputs */
/** @typedef {{}} Audit_ResultInputs */
/** @typedef {{}} Audit_SinceInputs */
/** @typedef {{}} Audit_SourceInputs */
/** @typedef {{}} Audit_TimeInputs */
/** @typedef {{}} Audit_TypeInputs */
/** @typedef {{ path: NonNullable<unknown> }} Auth_Bootstrap_HelpInputs */
/** @typedef {{}} Auth_Bootstrap_TokenInputs */
/** @typedef {{}} Auth_Choose_PasswordInputs */
/** @typedef {{}} Auth_Confirm_New_PasswordInputs */
/** @typedef {{}} Auth_Confirm_PasswordInputs */
/** @typedef {{}} Auth_Create_UserInputs */
/** @typedef {{}} Auth_Create_User_FailedInputs */
/** @typedef {{}} Auth_Login_FailedInputs */
/** @typedef {{}} Auth_NameInputs */
/** @typedef {{}} Auth_New_PasswordInputs */
/** @typedef {{}} Auth_PasswordInputs */
/** @typedef {{}} Auth_Password_ComplexityInputs */
/** @typedef {{ count: NonNullable<unknown> }} Auth_Password_HintInputs */
/** @typedef {{ count: NonNullable<unknown> }} Auth_Password_MinimumInputs */
/** @typedef {{}} Auth_Password_SetInputs */
/** @typedef {{}} Auth_Passwords_MismatchInputs */
/** @typedef {{}} Auth_Set_A_New_PasswordInputs */
/** @typedef {{}} Auth_Set_New_PasswordInputs */
/** @typedef {{}} Auth_Set_PasswordInputs */
/** @typedef {{}} Auth_Set_Password_FailedInputs */
/** @typedef {{}} Auth_SetupInputs */
/** @typedef {{}} Auth_Setup_DescriptionInputs */
/** @typedef {{}} Auth_Setup_WelcomeInputs */
/** @typedef {{}} Auth_Sign_InInputs */
/** @typedef {{}} Auth_Sign_In_TitleInputs */
/** @typedef {{}} Auth_UsernameInputs */
/** @typedef {{ name: NonNullable<unknown> }} Auth_Welcome_Choose_PasswordInputs */
/** @typedef {{}} Auto_Add_DevicesInputs */
/** @typedef {{}} Automation_Action_Activate_SceneInputs */
/** @typedef {{}} Automation_Action_Activate_Scene_DescriptionInputs */
/** @typedef {{}} Automation_Action_Change_ValueInputs */
/** @typedef {{}} Automation_Action_Change_Value_DescriptionInputs */
/** @typedef {{}} Automation_Action_Clear_AlarmInputs */
/** @typedef {{}} Automation_Action_Clear_Alarm_DescriptionInputs */
/** @typedef {{}} Automation_Action_Configure_DeviceInputs */
/** @typedef {{}} Automation_Action_Configure_Device_DescriptionInputs */
/** @typedef {{}} Automation_Action_Cycle_ScenesInputs */
/** @typedef {{}} Automation_Action_Cycle_Scenes_DescriptionInputs */
/** @typedef {{}} Automation_Action_Raise_AlarmInputs */
/** @typedef {{}} Automation_Action_Raise_Alarm_DescriptionInputs */
/** @typedef {{}} Automation_Action_Run_EffectInputs */
/** @typedef {{}} Automation_Action_Run_Effect_DescriptionInputs */
/** @typedef {{}} Automation_Action_Set_StateInputs */
/** @typedef {{}} Automation_Action_Set_State_DescriptionInputs */
/** @typedef {{}} Automation_Action_Toggle_StateInputs */
/** @typedef {{}} Automation_Action_Toggle_State_DescriptionInputs */
/** @typedef {{}} Automation_Add_TriggerInputs */
/** @typedef {{}} Automation_Change_DeltaInputs */
/** @typedef {{}} Automation_Change_No_FieldsInputs */
/** @typedef {{ minimum: NonNullable<unknown>, maximum: NonNullable<unknown> }} Automation_Change_RangeInputs */
/** @typedef {{}} Automation_Change_Select_FieldInputs */
/** @typedef {{}} Automation_Change_ValueInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Code_Ambiguous_NameInputs */
/** @typedef {{}} Automation_Code_Check_JsonInputs */
/** @typedef {{ id: NonNullable<unknown> }} Automation_Code_Duplicate_IdInputs */
/** @typedef {{}} Automation_Code_Expected_ArrayInputs */
/** @typedef {{}} Automation_Code_Expected_NumberInputs */
/** @typedef {{}} Automation_Code_Expected_ObjectInputs */
/** @typedef {{}} Automation_Code_Expected_StringInputs */
/** @typedef {{ value: NonNullable<unknown> }} Automation_Code_Invalid_DurationInputs */
/** @typedef {{}} Automation_Code_Invalid_NameInputs */
/** @typedef {{ value: NonNullable<unknown> }} Automation_Code_Invalid_TimeInputs */
/** @typedef {{ key: NonNullable<unknown> }} Automation_Code_Invalid_ValueInputs */
/** @typedef {{}} Automation_Code_Key_AfterInputs */
/** @typedef {{}} Automation_Code_Key_AllInputs */
/** @typedef {{}} Automation_Code_Key_AnyInputs */
/** @typedef {{}} Automation_Code_Key_AvgInputs */
/** @typedef {{}} Automation_Code_Key_BetweenInputs */
/** @typedef {{}} Automation_Code_Key_CountInputs */
/** @typedef {{}} Automation_Code_Key_DaysInputs */
/** @typedef {{}} Automation_Code_Key_DefineInputs */
/** @typedef {{}} Automation_Code_Key_EffectInputs */
/** @typedef {{}} Automation_Code_Key_Event_TypeInputs */
/** @typedef {{}} Automation_Code_Key_FieldInputs */
/** @typedef {{}} Automation_Code_Key_FiltersInputs */
/** @typedef {{}} Automation_Code_Key_GraphInputs */
/** @typedef {{}} Automation_Code_Key_IdInputs */
/** @typedef {{}} Automation_Code_Key_MaxInputs */
/** @typedef {{}} Automation_Code_Key_MessageInputs */
/** @typedef {{}} Automation_Code_Key_MinInputs */
/** @typedef {{}} Automation_Code_Key_NameInputs */
/** @typedef {{}} Automation_Code_Key_NotInputs */
/** @typedef {{}} Automation_Code_Key_RulesInputs */
/** @typedef {{}} Automation_Code_Key_Scene_ActiveInputs */
/** @typedef {{}} Automation_Code_Key_SettingsInputs */
/** @typedef {{}} Automation_Code_Key_SinceInputs */
/** @typedef {{}} Automation_Code_Key_StateInputs */
/** @typedef {{}} Automation_Code_Key_TargetInputs */
/** @typedef {{}} Automation_Code_Key_WhereInputs */
/** @typedef {{}} Automation_Code_Kind_SceneInputs */
/** @typedef {{}} Automation_Code_Kind_WebhookInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Code_Macro_ArgsInputs */
/** @typedef {{ key: NonNullable<unknown> }} Automation_Code_Missing_KeyInputs */
/** @typedef {{}} Automation_Code_Needs_TriggerInputs */
/** @typedef {{ keys: NonNullable<unknown> }} Automation_Code_One_OfInputs */
/** @typedef {{ rule: NonNullable<unknown> }} Automation_Code_Rule_TriggerInputs */
/** @typedef {{ value: NonNullable<unknown> }} Automation_Code_Unknown_DayInputs */
/** @typedef {{ id: NonNullable<unknown> }} Automation_Code_Unknown_IdInputs */
/** @typedef {{ key: NonNullable<unknown> }} Automation_Code_Unknown_KeyInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Code_Unknown_MacroInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Code_Unknown_NameInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Code_Wrong_MacroInputs */
/** @typedef {{}} Automation_Condition_CustomInputs */
/** @typedef {{}} Automation_Condition_Custom_DescriptionInputs */
/** @typedef {{}} Automation_Condition_Device_StateInputs */
/** @typedef {{}} Automation_Condition_Device_State_DescriptionInputs */
/** @typedef {{}} Automation_Condition_InvertInputs */
/** @typedef {{ condition: NonNullable<unknown> }} Automation_Condition_InvertedInputs */
/** @typedef {{}} Automation_Condition_Time_WindowInputs */
/** @typedef {{}} Automation_Condition_Time_Window_DescriptionInputs */
/** @typedef {{}} Automation_Condition_WeekdayInputs */
/** @typedef {{}} Automation_Condition_Weekday_DescriptionInputs */
/** @typedef {{}} Automation_Editor_Add_NodeInputs */
/** @typedef {{}} Automation_Editor_AutoInputs */
/** @typedef {{}} Automation_Editor_Change_IconInputs */
/** @typedef {{}} Automation_Editor_CodeInputs */
/** @typedef {{}} Automation_Editor_Copy_NodesInputs */
/** @typedef {{}} Automation_Editor_Copy_Trigger_ConditionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Editor_Delete_DescriptionInputs */
/** @typedef {{}} Automation_Editor_Delete_FailedInputs */
/** @typedef {{}} Automation_Editor_Delete_TitleInputs */
/** @typedef {{}} Automation_Editor_EditInputs */
/** @typedef {{}} Automation_Editor_FallbackInputs */
/** @typedef {{}} Automation_Editor_Fire_FailedInputs */
/** @typedef {{}} Automation_Editor_Fire_TriggerInputs */
/** @typedef {{}} Automation_Editor_FreeInputs */
/** @typedef {{}} Automation_Editor_Graph_AriaInputs */
/** @typedef {{}} Automation_Editor_LiveInputs */
/** @typedef {{}} Automation_Editor_LockInputs */
/** @typedef {{}} Automation_Editor_Name_PlaceholderInputs */
/** @typedef {{}} Automation_Editor_PasteInputs */
/** @typedef {{}} Automation_Editor_Paste_NodesInputs */
/** @typedef {{}} Automation_Editor_Save_FailedInputs */
/** @typedef {{}} Automation_Editor_SortInputs */
/** @typedef {{}} Automation_Editor_UnlockInputs */
/** @typedef {{}} Automation_Editor_VisualInputs */
/** @typedef {{}} Automation_Graph_Input_RequiredInputs */
/** @typedef {{}} Automation_Graph_Invalid_OperatorInputs */
/** @typedef {{}} Automation_Node_ActionInputs */
/** @typedef {{}} Automation_Node_Add_SceneInputs */
/** @typedef {{}} Automation_Node_AdvancedInputs */
/** @typedef {{}} Automation_Node_AfterInputs */
/** @typedef {{}} Automation_Node_After_HourInputs */
/** @typedef {{}} Automation_Node_After_MinuteInputs */
/** @typedef {{}} Automation_Node_Alarm_AutoInputs */
/** @typedef {{}} Automation_Node_Alarm_Id_Clear_PlaceholderInputs */
/** @typedef {{}} Automation_Node_Alarm_Id_PlaceholderInputs */
/** @typedef {{}} Automation_Node_Alarm_Message_PlaceholderInputs */
/** @typedef {{}} Automation_Node_Alarm_One_ShotInputs */
/** @typedef {{}} Automation_Node_BeforeInputs */
/** @typedef {{}} Automation_Node_Before_HourInputs */
/** @typedef {{}} Automation_Node_Before_MinuteInputs */
/** @typedef {{}} Automation_Node_ConditionInputs */
/** @typedef {{}} Automation_Node_Condition_ExpressionInputs */
/** @typedef {{}} Automation_Node_CooldownInputs */
/** @typedef {{}} Automation_Node_Cooldown_AboutInputs */
/** @typedef {{}} Automation_Node_Cooldown_HelpInputs */
/** @typedef {{ duration: NonNullable<unknown> }} Automation_Node_Cooldown_ShortInputs */
/** @typedef {{}} Automation_Node_Cron_PlaceholderInputs */
/** @typedef {{}} Automation_Node_Custom_Expression_PlaceholderInputs */
/** @typedef {{ id: NonNullable<unknown> }} Automation_Node_Deleted_SceneInputs */
/** @typedef {{}} Automation_Node_Event_AvailabilityInputs */
/** @typedef {{}} Automation_Node_Event_Device_AddedInputs */
/** @typedef {{}} Automation_Node_Event_Device_RemovedInputs */
/** @typedef {{}} Automation_Node_Event_State_ChangedInputs */
/** @typedef {{}} Automation_Node_Event_Value_PlaceholderInputs */
/** @typedef {{}} Automation_Node_Filter_TypeInputs */
/** @typedef {{}} Automation_Node_GraceInputs */
/** @typedef {{}} Automation_Node_Grace_AboutInputs */
/** @typedef {{}} Automation_Node_Grace_HelpInputs */
/** @typedef {{ duration: NonNullable<unknown> }} Automation_Node_Grace_ShortInputs */
/** @typedef {{}} Automation_Node_HoldInputs */
/** @typedef {{}} Automation_Node_Hold_AboutInputs */
/** @typedef {{}} Automation_Node_Hold_DeviceInputs */
/** @typedef {{}} Automation_Node_Hold_HelpInputs */
/** @typedef {{ duration: NonNullable<unknown> }} Automation_Node_Hold_PendingInputs */
/** @typedef {{}} Automation_Node_HoursInputs */
/** @typedef {{}} Automation_Node_KindInputs */
/** @typedef {{}} Automation_Node_MinutesInputs */
/** @typedef {{}} Automation_Node_Missing_ScenesInputs */
/** @typedef {{}} Automation_Node_Move_DownInputs */
/** @typedef {{}} Automation_Node_Move_UpInputs */
/** @typedef {{}} Automation_Node_No_ScenesInputs */
/** @typedef {{}} Automation_Node_Pick_Device_ConfigureInputs */
/** @typedef {{}} Automation_Node_RemovedInputs */
/** @typedef {{}} Automation_Node_Schedule_AtInputs */
/** @typedef {{}} Automation_Node_Schedule_CustomInputs */
/** @typedef {{}} Automation_Node_Schedule_EveryInputs */
/** @typedef {{}} Automation_Node_Schedule_HourInputs */
/** @typedef {{}} Automation_Node_Schedule_IntervalInputs */
/** @typedef {{}} Automation_Node_Schedule_MinuteInputs */
/** @typedef {{}} Automation_Node_Schedule_SecondInputs */
/** @typedef {{}} Automation_Node_SecondsInputs */
/** @typedef {{}} Automation_Node_Select_ActionInputs */
/** @typedef {{}} Automation_Node_Select_ConditionInputs */
/** @typedef {{}} Automation_Node_Select_DeviceInputs */
/** @typedef {{}} Automation_Node_Select_EffectInputs */
/** @typedef {{}} Automation_Node_Select_EventInputs */
/** @typedef {{}} Automation_Node_Select_PropertyInputs */
/** @typedef {{}} Automation_Node_Select_SceneInputs */
/** @typedef {{}} Automation_Node_Select_TargetInputs */
/** @typedef {{}} Automation_Node_Select_TriggerInputs */
/** @typedef {{}} Automation_Node_Select_ValueInputs */
/** @typedef {{}} Automation_Node_Select_WebhookInputs */
/** @typedef {{}} Automation_Node_SeverityInputs */
/** @typedef {{}} Automation_Node_Severity_HighInputs */
/** @typedef {{}} Automation_Node_Severity_LowInputs */
/** @typedef {{}} Automation_Node_Severity_MediumInputs */
/** @typedef {{}} Automation_Node_SimpleInputs */
/** @typedef {{}} Automation_Node_TriggerInputs */
/** @typedef {{}} Automation_Node_Value_PlaceholderInputs */
/** @typedef {{}} Automation_Node_Webhook_DisabledInputs */
/** @typedef {{}} Automation_Node_Webhook_EnabledInputs */
/** @typedef {{}} Automation_Operator_AndInputs */
/** @typedef {{}} Automation_Operator_DelayInputs */
/** @typedef {{}} Automation_Operator_OrInputs */
/** @typedef {{}} Automation_Operator_TitleInputs */
/** @typedef {{}} Automation_Panel_CloseInputs */
/** @typedef {{}} Automation_Panel_Macro_HintInputs */
/** @typedef {{}} Automation_Review_DefinitionsInputs */
/** @typedef {{}} Automation_Review_GraphInputs */
/** @typedef {{}} Automation_Review_NodeInputs */
/** @typedef {{}} Automation_Review_ReferenceInputs */
/** @typedef {{ time: NonNullable<unknown>, days: NonNullable<unknown> }} Automation_Schedule_At_DaysInputs */
/** @typedef {{ time: NonNullable<unknown> }} Automation_Schedule_Every_Day_AtInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automation_Schedule_Every_HoursInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automation_Schedule_Every_MinutesInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automation_Schedule_Every_SecondsInputs */
/** @typedef {{}} Automation_Schedule_Not_SetInputs */
/** @typedef {{}} Automation_State_Clear_BrightnessInputs */
/** @typedef {{}} Automation_State_Clear_ColorInputs */
/** @typedef {{}} Automation_State_Clear_Color_TemperatureInputs */
/** @typedef {{}} Automation_State_Clear_FanInputs */
/** @typedef {{}} Automation_State_Clear_ModeInputs */
/** @typedef {{}} Automation_State_Clear_PowerInputs */
/** @typedef {{}} Automation_State_Clear_SwingInputs */
/** @typedef {{}} Automation_State_Clear_Target_TemperatureInputs */
/** @typedef {{}} Automation_State_Clear_TransitionInputs */
/** @typedef {{}} Automation_State_Color_TemperatureInputs */
/** @typedef {{}} Automation_State_FanInputs */
/** @typedef {{}} Automation_State_ModeInputs */
/** @typedef {{}} Automation_State_No_CapabilitiesInputs */
/** @typedef {{}} Automation_State_PowerInputs */
/** @typedef {{}} Automation_State_Select_FanInputs */
/** @typedef {{}} Automation_State_Select_ModeInputs */
/** @typedef {{}} Automation_State_Select_SwingInputs */
/** @typedef {{}} Automation_State_SetInputs */
/** @typedef {{}} Automation_State_SwingInputs */
/** @typedef {{}} Automation_State_Target_TemperatureInputs */
/** @typedef {{}} Automation_State_TransitionInputs */
/** @typedef {{}} Automation_State_Transition_SecondsInputs */
/** @typedef {{ scene: NonNullable<unknown> }} Automation_Summary_Activate_SceneInputs */
/** @typedef {{ device: NonNullable<unknown> }} Automation_Summary_AvailabilityInputs */
/** @typedef {{ field: NonNullable<unknown>, amount: NonNullable<unknown>, target: NonNullable<unknown> }} Automation_Summary_Change_ValueInputs */
/** @typedef {{ alarm: NonNullable<unknown> }} Automation_Summary_Clear_AlarmInputs */
/** @typedef {{ device: NonNullable<unknown> }} Automation_Summary_ConfigureInputs */
/** @typedef {{ scene: NonNullable<unknown> }} Automation_Summary_Cycle_CurrentInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automation_Summary_Cycle_ScenesInputs */
/** @typedef {{ event: NonNullable<unknown>, device: NonNullable<unknown> }} Automation_Summary_Device_EventInputs */
/** @typedef {{ message: NonNullable<unknown> }} Automation_Summary_Raise_AlarmInputs */
/** @typedef {{ effect: NonNullable<unknown>, target: NonNullable<unknown> }} Automation_Summary_Run_EffectInputs */
/** @typedef {{ target: NonNullable<unknown> }} Automation_Summary_ToggleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Summary_Uses_MacroInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automation_Summary_WebhookInputs */
/** @typedef {{}} Automation_Timing_ImmediateInputs */
/** @typedef {{}} Automation_Trigger_AvailabilityInputs */
/** @typedef {{}} Automation_Trigger_Availability_DescriptionInputs */
/** @typedef {{}} Automation_Trigger_CustomInputs */
/** @typedef {{}} Automation_Trigger_Custom_DescriptionInputs */
/** @typedef {{}} Automation_Trigger_Device_EventInputs */
/** @typedef {{}} Automation_Trigger_Device_Event_DescriptionInputs */
/** @typedef {{}} Automation_Trigger_Device_StateInputs */
/** @typedef {{}} Automation_Trigger_Device_State_DescriptionInputs */
/** @typedef {{}} Automation_Trigger_PromptInputs */
/** @typedef {{}} Automation_Trigger_ScheduleInputs */
/** @typedef {{}} Automation_Trigger_Schedule_DescriptionInputs */
/** @typedef {{}} Automation_Trigger_WebhookInputs */
/** @typedef {{}} Automation_Trigger_Webhook_DescriptionInputs */
/** @typedef {{}} Automation_Validation_Action_RequiredInputs */
/** @typedef {{}} Automation_Validation_Alarm_Id_RequiredInputs */
/** @typedef {{}} Automation_Validation_Button_As_StateInputs */
/** @typedef {{}} Automation_Validation_Button_RequiredInputs */
/** @typedef {{}} Automation_Validation_Change_Mode_InvalidInputs */
/** @typedef {{}} Automation_Validation_Condition_RequiredInputs */
/** @typedef {{}} Automation_Validation_Cron_RequiredInputs */
/** @typedef {{}} Automation_Validation_Delta_Non_ZeroInputs */
/** @typedef {{}} Automation_Validation_Device_RequiredInputs */
/** @typedef {{}} Automation_Validation_Effect_RequiredInputs */
/** @typedef {{}} Automation_Validation_Event_RequiredInputs */
/** @typedef {{}} Automation_Validation_Event_UnsupportedInputs */
/** @typedef {{}} Automation_Validation_Expression_RequiredInputs */
/** @typedef {{}} Automation_Validation_Field_RequiredInputs */
/** @typedef {{}} Automation_Validation_Filter_Number_Operator_TypeInputs */
/** @typedef {{}} Automation_Validation_Filter_Path_RequiredInputs */
/** @typedef {{}} Automation_Validation_Filter_Text_Operator_TypeInputs */
/** @typedef {{}} Automation_Validation_Filter_Value_RequiredInputs */
/** @typedef {{}} Automation_Validation_Filter_Value_Type_RequiredInputs */
/** @typedef {{}} Automation_Validation_Interval_PositiveInputs */
/** @typedef {{}} Automation_Validation_Invalid_State_FieldInputs */
/** @typedef {{}} Automation_Validation_Json_InvalidInputs */
/** @typedef {{}} Automation_Validation_Property_RequiredInputs */
/** @typedef {{}} Automation_Validation_Rules_RequiredInputs */
/** @typedef {{}} Automation_Validation_Scene_Reference_InvalidInputs */
/** @typedef {{}} Automation_Validation_Scenes_MinimumInputs */
/** @typedef {{}} Automation_Validation_Setting_InvalidInputs */
/** @typedef {{}} Automation_Validation_Setting_Value_InvalidInputs */
/** @typedef {{}} Automation_Validation_Settings_RequiredInputs */
/** @typedef {{}} Automation_Validation_Target_RequiredInputs */
/** @typedef {{}} Automation_Validation_Trigger_RequiredInputs */
/** @typedef {{}} Automation_Validation_Value_RequiredInputs */
/** @typedef {{}} Automation_Validation_Webhook_RequiredInputs */
/** @typedef {{}} Automation_Webhook_Add_FilterInputs */
/** @typedef {{}} Automation_Webhook_Filter_Path_AriaInputs */
/** @typedef {{}} Automation_Webhook_Filter_Value_AriaInputs */
/** @typedef {{}} Automation_Webhook_FiltersInputs */
/** @typedef {{}} Automation_Webhook_OperatorInputs */
/** @typedef {{}} Automation_Webhook_Operator_At_LeastInputs */
/** @typedef {{}} Automation_Webhook_Operator_At_MostInputs */
/** @typedef {{}} Automation_Webhook_Operator_ContainsInputs */
/** @typedef {{}} Automation_Webhook_Operator_Ends_WithInputs */
/** @typedef {{}} Automation_Webhook_Operator_EqualsInputs */
/** @typedef {{}} Automation_Webhook_Operator_ExistsInputs */
/** @typedef {{}} Automation_Webhook_Operator_Greater_ThanInputs */
/** @typedef {{}} Automation_Webhook_Operator_Less_ThanInputs */
/** @typedef {{}} Automation_Webhook_Operator_Not_EqualsInputs */
/** @typedef {{}} Automation_Webhook_Operator_Not_ExistsInputs */
/** @typedef {{}} Automation_Webhook_Operator_Starts_WithInputs */
/** @typedef {{}} Automation_Webhook_PathInputs */
/** @typedef {{}} Automation_Webhook_Remove_FilterInputs */
/** @typedef {{}} Automation_Webhook_Source_BodyInputs */
/** @typedef {{}} Automation_Webhook_Source_HeaderInputs */
/** @typedef {{}} Automation_Webhook_Source_QueryInputs */
/** @typedef {{}} Automation_Webhook_Type_BooleanInputs */
/** @typedef {{}} Automation_Webhook_Type_NullInputs */
/** @typedef {{}} Automation_Webhook_Type_NumberInputs */
/** @typedef {{}} Automation_Webhook_Type_TextInputs */
/** @typedef {{}} Automation_Webhook_ValueInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automations_Action_CountInputs */
/** @typedef {{}} Automations_Column_CompositionInputs */
/** @typedef {{}} Automations_Column_Created_ByInputs */
/** @typedef {{}} Automations_Column_Last_TriggeredInputs */
/** @typedef {{}} Automations_Column_MetaInputs */
/** @typedef {{}} Automations_Column_NameInputs */
/** @typedef {{}} Automations_CreateInputs */
/** @typedef {{}} Automations_Create_DescriptionInputs */
/** @typedef {{}} Automations_Create_FirstInputs */
/** @typedef {{}} Automations_Create_MoreInputs */
/** @typedef {{}} Automations_Create_ShortInputs */
/** @typedef {{}} Automations_CreatingInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automations_Delete_DescriptionInputs */
/** @typedef {{}} Automations_Delete_Many_DescriptionInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automations_Delete_Many_TitleInputs */
/** @typedef {{}} Automations_Delete_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automations_DisableInputs */
/** @typedef {{}} Automations_EditInputs */
/** @typedef {{}} Automations_EmptyInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automations_EnableInputs */
/** @typedef {{}} Automations_Error_CreateInputs */
/** @typedef {{}} Automations_Error_DeleteInputs */
/** @typedef {{}} Automations_Error_Delete_ManyInputs */
/** @typedef {{}} Automations_Error_IconInputs */
/** @typedef {{}} Automations_Error_RenameInputs */
/** @typedef {{}} Automations_Error_ToggleInputs */
/** @typedef {{}} Automations_Filter_ActionInputs */
/** @typedef {{}} Automations_Filter_DeviceInputs */
/** @typedef {{}} Automations_Filter_EmptyInputs */
/** @typedef {{}} Automations_Filter_EnabledInputs */
/** @typedef {{}} Automations_Filter_SceneInputs */
/** @typedef {{}} Automations_Filter_TriggerInputs */
/** @typedef {{ time: NonNullable<unknown> }} Automations_FiredInputs */
/** @typedef {{}} Automations_ManageInputs */
/** @typedef {{}} Automations_Name_PlaceholderInputs */
/** @typedef {{}} Automations_No_MatchInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automations_Node_CountInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automations_Operator_CountInputs */
/** @typedef {{}} Automations_SearchInputs */
/** @typedef {{ name: NonNullable<unknown> }} Automations_SelectInputs */
/** @typedef {{}} Automations_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Automations_Trigger_CountInputs */
/** @typedef {{}} Automations_Trigger_EventInputs */
/** @typedef {{}} Automations_Trigger_ScheduleInputs */
/** @typedef {{ time: NonNullable<unknown> }} Button_Action_AtInputs */
/** @typedef {{}} Button_Last_ActionInputs */
/** @typedef {{ time: NonNullable<unknown> }} Button_Last_SeenInputs */
/** @typedef {{}} Button_No_ActionInputs */
/** @typedef {{}} Claude_Choose_ModelInputs */
/** @typedef {{}} Claude_Connect_ManagedInputs */
/** @typedef {{}} Claude_Connect_ModelInputs */
/** @typedef {{}} Claude_Connect_SaveInputs */
/** @typedef {{}} Claude_Connect_TokenInputs */
/** @typedef {{}} Claude_ModelInputs */
/** @typedef {{}} Claude_Models_FailedInputs */
/** @typedef {{}} Claude_TokenInputs */
/** @typedef {{}} Claude_Token_KeepInputs */
/** @typedef {{}} Cleaning_Add_LandmarkInputs */
/** @typedef {{}} Cleaning_AlignInputs */
/** @typedef {{}} Cleaning_Alignment_Load_FailedInputs */
/** @typedef {{}} Cleaning_Alignment_Save_FailedInputs */
/** @typedef {{}} Cleaning_Area_CleanedInputs */
/** @typedef {{}} Cleaning_CleanInputs */
/** @typedef {{}} Cleaning_Clean_SensorsInputs */
/** @typedef {{}} Cleaning_Clean_Sensors_SoonInputs */
/** @typedef {{}} Cleaning_ControlInputs */
/** @typedef {{}} Cleaning_Create_FloorplanInputs */
/** @typedef {{}} Cleaning_Current_TaskInputs */
/** @typedef {{}} Cleaning_DiagnosticsInputs */
/** @typedef {{}} Cleaning_DockInputs */
/** @typedef {{}} Cleaning_Dreame_RoomsInputs */
/** @typedef {{}} Cleaning_ElapsedInputs */
/** @typedef {{}} Cleaning_Empty_BinInputs */
/** @typedef {{}} Cleaning_Estimated_ProgressInputs */
/** @typedef {{}} Cleaning_ExternalInputs */
/** @typedef {{}} Cleaning_External_OriginInputs */
/** @typedef {{}} Cleaning_FailedInputs */
/** @typedef {{}} Cleaning_FilterInputs */
/** @typedef {{}} Cleaning_HighInputs */
/** @typedef {{}} Cleaning_HistoryInputs */
/** @typedef {{}} Cleaning_Hive_RoomsInputs */
/** @typedef {{ number: NonNullable<unknown> }} Cleaning_Landmark_NumberInputs */
/** @typedef {{ number: NonNullable<unknown>, map: NonNullable<unknown> }} Cleaning_Landmark_PartnerInputs */
/** @typedef {{ time: NonNullable<unknown> }} Cleaning_Last_SeenInputs */
/** @typedef {{}} Cleaning_Link_RoomsInputs */
/** @typedef {{}} Cleaning_Load_MoreInputs */
/** @typedef {{}} Cleaning_LocateInputs */
/** @typedef {{}} Cleaning_LowInputs */
/** @typedef {{}} Cleaning_Main_BrushInputs */
/** @typedef {{}} Cleaning_MaintenanceInputs */
/** @typedef {{}} Cleaning_ManufacturerInputs */
/** @typedef {{}} Cleaning_MapInputs */
/** @typedef {{}} Cleaning_Map_DockInputs */
/** @typedef {{ id: NonNullable<unknown> }} Cleaning_Map_NameInputs */
/** @typedef {{ id: NonNullable<unknown> }} Cleaning_Map_RoomInputs */
/** @typedef {{}} Cleaning_Map_SelectInputs */
/** @typedef {{}} Cleaning_Map_TitleInputs */
/** @typedef {{}} Cleaning_Map_Zoom_InInputs */
/** @typedef {{}} Cleaning_Map_Zoom_OutInputs */
/** @typedef {{}} Cleaning_Mark_CleanedInputs */
/** @typedef {{}} Cleaning_Mark_ReplacedInputs */
/** @typedef {{}} Cleaning_MediumInputs */
/** @typedef {{}} Cleaning_Missing_RoomInputs */
/** @typedef {{}} Cleaning_ModelInputs */
/** @typedef {{}} Cleaning_Model_IdInputs */
/** @typedef {{}} Cleaning_No_AvailableInputs */
/** @typedef {{}} Cleaning_No_HistoryInputs */
/** @typedef {{}} Cleaning_OptionsInputs */
/** @typedef {{}} Cleaning_OverlayInputs */
/** @typedef {{}} Cleaning_PauseInputs */
/** @typedef {{ number: NonNullable<unknown> }} Cleaning_Place_LandmarkInputs */
/** @typedef {{}} Cleaning_Position_UnavailableInputs */
/** @typedef {{}} Cleaning_ProgressInputs */
/** @typedef {{}} Cleaning_QuietInputs */
/** @typedef {{}} Cleaning_RemainingInputs */
/** @typedef {{}} Cleaning_RepeatsInputs */
/** @typedef {{}} Cleaning_ReplaceInputs */
/** @typedef {{}} Cleaning_Replace_FilterInputs */
/** @typedef {{}} Cleaning_Replace_Filter_SoonInputs */
/** @typedef {{}} Cleaning_Replace_Main_BrushInputs */
/** @typedef {{}} Cleaning_Replace_Main_Brush_SoonInputs */
/** @typedef {{}} Cleaning_Replace_Side_BrushInputs */
/** @typedef {{}} Cleaning_Replace_Side_Brush_SoonInputs */
/** @typedef {{}} Cleaning_Replace_TitleInputs */
/** @typedef {{}} Cleaning_ResumeInputs */
/** @typedef {{}} Cleaning_RobotInputs */
/** @typedef {{}} Cleaning_Robot_SettingsInputs */
/** @typedef {{}} Cleaning_RoomsInputs */
/** @typedef {{}} Cleaning_Rotate_LeftInputs */
/** @typedef {{}} Cleaning_Rotate_RightInputs */
/** @typedef {{}} Cleaning_Select_RobotInputs */
/** @typedef {{}} Cleaning_Selection_ChangedInputs */
/** @typedef {{}} Cleaning_SensorsInputs */
/** @typedef {{}} Cleaning_Shared_RoomsInputs */
/** @typedef {{}} Cleaning_Show_On_MapInputs */
/** @typedef {{}} Cleaning_Side_BrushInputs */
/** @typedef {{}} Cleaning_StandardInputs */
/** @typedef {{}} Cleaning_StartInputs */
/** @typedef {{}} Cleaning_Start_NewInputs */
/** @typedef {{}} Cleaning_Status_AttentionInputs */
/** @typedef {{}} Cleaning_Status_CancelledInputs */
/** @typedef {{}} Cleaning_Status_CleaningInputs */
/** @typedef {{}} Cleaning_Status_CompletedInputs */
/** @typedef {{}} Cleaning_Status_DockedInputs */
/** @typedef {{}} Cleaning_Status_EndedInputs */
/** @typedef {{}} Cleaning_Status_FailedInputs */
/** @typedef {{}} Cleaning_Status_IdleInputs */
/** @typedef {{}} Cleaning_Status_OfflineInputs */
/** @typedef {{}} Cleaning_Status_PausedInputs */
/** @typedef {{}} Cleaning_Status_ReturningInputs */
/** @typedef {{}} Cleaning_Status_StartingInputs */
/** @typedef {{}} Cleaning_Status_StoppingInputs */
/** @typedef {{}} Cleaning_Status_UnknownInputs */
/** @typedef {{}} Cleaning_StopInputs */
/** @typedef {{}} Cleaning_StrongInputs */
/** @typedef {{}} Cleaning_SuctionInputs */
/** @typedef {{}} Cleaning_TitleInputs */
/** @typedef {{}} Cleaning_TurboInputs */
/** @typedef {{}} Cleaning_WaterInputs */
/** @typedef {{}} Cleaning_Whole_ApartmentInputs */
/** @typedef {{}} Color_Picker_AriaInputs */
/** @typedef {{}} Common_Add_ToInputs */
/** @typedef {{}} Common_BackInputs */
/** @typedef {{}} Common_Brand_NameInputs */
/** @typedef {{}} Common_CancelInputs */
/** @typedef {{}} Common_ClearInputs */
/** @typedef {{}} Common_CloseInputs */
/** @typedef {{}} Common_CompleteInputs */
/** @typedef {{}} Common_ConfirmInputs */
/** @typedef {{}} Common_ContinueInputs */
/** @typedef {{}} Common_CopiedInputs */
/** @typedef {{}} Common_CopyInputs */
/** @typedef {{}} Common_Copy_IdInputs */
/** @typedef {{}} Common_DeleteInputs */
/** @typedef {{}} Common_DisableInputs */
/** @typedef {{}} Common_DismissInputs */
/** @typedef {{}} Common_EditInputs */
/** @typedef {{}} Common_EnableInputs */
/** @typedef {{}} Common_Error_GenericInputs */
/** @typedef {{}} Common_Error_Load_DataInputs */
/** @typedef {{}} Common_Error_Server_UnreachableInputs */
/** @typedef {{}} Common_Error_Try_AgainInputs */
/** @typedef {{}} Common_In_ProgressInputs */
/** @typedef {{}} Common_LoadingInputs */
/** @typedef {{}} Common_NoInputs */
/** @typedef {{}} Common_PasteInputs */
/** @typedef {{}} Common_PauseInputs */
/** @typedef {{}} Common_RemoveInputs */
/** @typedef {{}} Common_RenameInputs */
/** @typedef {{}} Common_ResumeInputs */
/** @typedef {{}} Common_SaveInputs */
/** @typedef {{}} Common_SavingInputs */
/** @typedef {{}} Common_SearchInputs */
/** @typedef {{}} Common_Search_ClearInputs */
/** @typedef {{}} Common_SelectInputs */
/** @typedef {{}} Common_SuccessfulInputs */
/** @typedef {{}} Common_SupportedInputs */
/** @typedef {{}} Common_Time_Hour_PlaceholderInputs */
/** @typedef {{}} Common_Time_Minute_PlaceholderInputs */
/** @typedef {{}} Common_Time_Second_PlaceholderInputs */
/** @typedef {{}} Common_Try_AgainInputs */
/** @typedef {{ value: NonNullable<unknown> }} Common_Unknown_ValueInputs */
/** @typedef {{}} Common_UnsupportedInputs */
/** @typedef {{}} Common_UploadingInputs */
/** @typedef {{}} Common_YesInputs */
/** @typedef {{}} Connection_AttentionInputs */
/** @typedef {{}} Connection_Authentication_FailedInputs */
/** @typedef {{}} Connection_ConfigurationInputs */
/** @typedef {{}} Connection_ConnectedInputs */
/** @typedef {{}} Connection_ConnectingInputs */
/** @typedef {{}} Connection_DiscoveryInputs */
/** @typedef {{}} Connection_DnsInputs */
/** @typedef {{}} Connection_FailedInputs */
/** @typedef {{}} Connection_Local_OnlyInputs */
/** @typedef {{}} Connection_Retry_NowInputs */
/** @typedef {{}} Connection_SettingsInputs */
/** @typedef {{}} Connection_SubscriptionInputs */
/** @typedef {{}} Connection_TestInputs */
/** @typedef {{}} Connection_TimeoutInputs */
/** @typedef {{}} Connection_Tls_FailedInputs */
/** @typedef {{}} Connection_UnavailableInputs */
/** @typedef {{}} Connection_UnconfiguredInputs */
/** @typedef {{}} Connection_UnreachableInputs */
/** @typedef {{}} Connection_Waiting_BridgeInputs */
/** @typedef {{}} Connection_Waiting_RetryInputs */
/** @typedef {{ role: NonNullable<unknown> }} Contact_NameInputs */
/** @typedef {{ role: NonNullable<unknown>, open: NonNullable<unknown>, unknown: NonNullable<unknown> }} Contact_Summary_MultipleInputs */
/** @typedef {{ role: NonNullable<unknown>, state: NonNullable<unknown> }} Contact_Summary_SingleInputs */
/** @typedef {{}} Dashboard_ApartmentInputs */
/** @typedef {{}} Dashboard_No_IntegrationsInputs */
/** @typedef {{}} Dashboard_No_Integrations_HelpInputs */
/** @typedef {{}} Dashboard_No_RoomsInputs */
/** @typedef {{}} Dashboard_No_Rooms_HelpInputs */
/** @typedef {{}} Dashboard_RoomsInputs */
/** @typedef {{}} Dashboard_Setup_IntegrationInputs */
/** @typedef {{}} Data_Viewer_AddInputs */
/** @typedef {{}} Data_Viewer_Add_SourceInputs */
/** @typedef {{}} Data_Viewer_Add_Source_DescriptionInputs */
/** @typedef {{}} Data_Viewer_ApartmentInputs */
/** @typedef {{}} Data_Viewer_Apartment_AllInputs */
/** @typedef {{}} Data_Viewer_Devices_ButtonsInputs */
/** @typedef {{}} Data_Viewer_Devices_LightsInputs */
/** @typedef {{}} Data_Viewer_Devices_OtherInputs */
/** @typedef {{}} Data_Viewer_Devices_PlugsInputs */
/** @typedef {{}} Data_Viewer_Devices_SensorsInputs */
/** @typedef {{}} Data_Viewer_Devices_SpeakersInputs */
/** @typedef {{}} Data_Viewer_EmptyInputs */
/** @typedef {{}} Data_Viewer_GroupsInputs */
/** @typedef {{}} Data_Viewer_No_SamplesInputs */
/** @typedef {{ name: NonNullable<unknown> }} Data_Viewer_Remove_SourceInputs */
/** @typedef {{}} Data_Viewer_RoomsInputs */
/** @typedef {{}} Data_Viewer_SourcesInputs */
/** @typedef {{}} Data_Viewer_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Adjust_Climate_NamedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Adjust_NamedInputs */
/** @typedef {{}} Device_ApplyInputs */
/** @typedef {{}} Device_Back_To_DevicesInputs */
/** @typedef {{}} Device_BrightnessInputs */
/** @typedef {{}} Device_ChargingInputs */
/** @typedef {{}} Device_ColorInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Command_FailedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Command_SentInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Config_AboutInputs */
/** @typedef {{}} Device_Config_Add_OneInputs */
/** @typedef {{}} Device_Config_Add_SettingInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Config_RemoveInputs */
/** @typedef {{}} Device_Config_Section_ClimateInputs */
/** @typedef {{}} Device_Config_Section_IndicatorInputs */
/** @typedef {{}} Device_Config_Section_LightInputs */
/** @typedef {{}} Device_Config_Section_OtherInputs */
/** @typedef {{}} Device_Config_Section_PresenceInputs */
/** @typedef {{}} Device_Configuration_FailedInputs */
/** @typedef {{}} Device_Configuration_TimeoutInputs */
/** @typedef {{}} Device_ControlInputs */
/** @typedef {{}} Device_Controls_DisabledInputs */
/** @typedef {{}} Device_Controls_Enable_HelpInputs */
/** @typedef {{}} Device_Copy_IdInputs */
/** @typedef {{}} Device_DetachedInputs */
/** @typedef {{}} Device_DiagnosticsInputs */
/** @typedef {{}} Device_FanInputs */
/** @typedef {{}} Device_Flags_AllInputs */
/** @typedef {{}} Device_Flags_NoneInputs */
/** @typedef {{ count: NonNullable<unknown>, total: NonNullable<unknown> }} Device_Flags_SummaryInputs */
/** @typedef {{}} Device_Fully_ChargedInputs */
/** @typedef {{}} Device_GenericInputs */
/** @typedef {{}} Device_HistoryInputs */
/** @typedef {{}} Device_IdInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Image_AltInputs */
/** @typedef {{}} Device_InfoInputs */
/** @typedef {{ time: NonNullable<unknown> }} Device_Last_ReadingInputs */
/** @typedef {{}} Device_Memberships_EmptyInputs */
/** @typedef {{}} Device_Memberships_SearchInputs */
/** @typedef {{}} Device_ModeInputs */
/** @typedef {{}} Device_NameInputs */
/** @typedef {{}} Device_No_OutagesInputs */
/** @typedef {{}} Device_No_StateInputs */
/** @typedef {{}} Device_Not_FoundInputs */
/** @typedef {{}} Device_Not_Found_HelpInputs */
/** @typedef {{}} Device_Outage_OngoingInputs */
/** @typedef {{}} Device_PowerInputs */
/** @typedef {{}} Device_Recent_OutagesInputs */
/** @typedef {{}} Device_RolesInputs */
/** @typedef {{}} Device_Roles_ApplianceInputs */
/** @typedef {{}} Device_Roles_ContactInputs */
/** @typedef {{}} Device_Roles_ControlsInputs */
/** @typedef {{}} Device_Roles_General_ContactInputs */
/** @typedef {{}} Device_Roles_Used_In_MapInputs */
/** @typedef {{}} Device_Save_FailedInputs */
/** @typedef {{}} Device_Select_FanInputs */
/** @typedef {{}} Device_Select_ModeInputs */
/** @typedef {{}} Device_Select_SpeedInputs */
/** @typedef {{}} Device_Select_SwingInputs */
/** @typedef {{}} Device_SettingsInputs */
/** @typedef {{}} Device_StatusInputs */
/** @typedef {{}} Device_SwingInputs */
/** @typedef {{}} Device_TargetInputs */
/** @typedef {{}} Device_Target_TemperatureInputs */
/** @typedef {{}} Device_Temperature_LowerInputs */
/** @typedef {{}} Device_Temperature_RaiseInputs */
/** @typedef {{ name: NonNullable<unknown> }} Device_Toggle_NamedInputs */
/** @typedef {{}} Device_Type_ButtonInputs */
/** @typedef {{}} Device_Type_ClimateInputs */
/** @typedef {{}} Device_Type_HubInputs */
/** @typedef {{}} Device_Type_LightInputs */
/** @typedef {{}} Device_Type_PlugInputs */
/** @typedef {{}} Device_Type_SensorInputs */
/** @typedef {{}} Device_Type_SpeakerInputs */
/** @typedef {{}} Device_Type_SwitchInputs */
/** @typedef {{}} Device_Type_UnknownInputs */
/** @typedef {{}} Device_UpdateInputs */
/** @typedef {{}} Device_WhiteInputs */
/** @typedef {{}} Devices_ActionsInputs */
/** @typedef {{}} Devices_Add_To_ActionInputs */
/** @typedef {{}} Devices_Add_To_DescriptionInputs */
/** @typedef {{}} Devices_Add_To_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Devices_Add_To_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Devices_Brightness_NamedInputs */
/** @typedef {{}} Devices_DisableInputs */
/** @typedef {{}} Devices_EditInputs */
/** @typedef {{}} Devices_EnableInputs */
/** @typedef {{}} Devices_NewInputs */
/** @typedef {{}} Devices_No_MatchInputs */
/** @typedef {{}} Devices_NoneInputs */
/** @typedef {{}} Devices_OfflineInputs */
/** @typedef {{}} Devices_OnlineInputs */
/** @typedef {{}} Devices_SearchInputs */
/** @typedef {{ name: NonNullable<unknown> }} Devices_Trigger_EventInputs */
/** @typedef {{}} Dreame_Connect_AccountInputs */
/** @typedef {{}} Dreame_Connect_ManagedInputs */
/** @typedef {{}} Dreame_Connect_RegionInputs */
/** @typedef {{}} Dreame_Connect_SaveInputs */
/** @typedef {{}} Dreame_EmailInputs */
/** @typedef {{}} Dreame_PasswordInputs */
/** @typedef {{}} Dreame_ReadInputs */
/** @typedef {{}} Dreame_RegionInputs */
/** @typedef {{}} Dreame_Region_CnInputs */
/** @typedef {{}} Dreame_Region_EuInputs */
/** @typedef {{}} Dreame_Region_InInputs */
/** @typedef {{}} Dreame_Region_KrInputs */
/** @typedef {{}} Dreame_Region_RuInputs */
/** @typedef {{}} Dreame_Region_SgInputs */
/** @typedef {{}} Dreame_Region_UsInputs */
/** @typedef {{}} Editor_Changed_ElsewhereInputs */
/** @typedef {{}} Editor_Reload_SavedInputs */
/** @typedef {{}} Editor_Reload_WarningInputs */
/** @typedef {{}} Effect_Action_RunInputs */
/** @typedef {{}} Effect_BackInputs */
/** @typedef {{}} Effect_Cap_BrightnessInputs */
/** @typedef {{}} Effect_Cap_ColorInputs */
/** @typedef {{}} Effect_Cap_Color_TempInputs */
/** @typedef {{}} Effect_Cap_On_OffInputs */
/** @typedef {{}} Effect_Change_IconInputs */
/** @typedef {{}} Effect_DeletedInputs */
/** @typedef {{}} Effect_FallbackInputs */
/** @typedef {{}} Effect_Load_FailedInputs */
/** @typedef {{}} Effect_Name_LabelInputs */
/** @typedef {{}} Effect_Native_Read_OnlyInputs */
/** @typedef {{}} Effect_Not_FoundInputs */
/** @typedef {{}} Effect_Not_Found_HelpInputs */
/** @typedef {{}} Effect_Running_SavedInputs */
/** @typedef {{}} Effect_Save_FailedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Effect_Timeline_Add_Clip_ToInputs */
/** @typedef {{}} Effect_Timeline_Add_TrackInputs */
/** @typedef {{}} Effect_Timeline_Add_Track_FirstInputs */
/** @typedef {{}} Effect_Timeline_AriaInputs */
/** @typedef {{ value: NonNullable<unknown> }} Effect_Timeline_Brightness_SummaryInputs */
/** @typedef {{ value: NonNullable<unknown> }} Effect_Timeline_Brightness_ValueInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effect_Timeline_Clip_CountInputs */
/** @typedef {{}} Effect_Timeline_Copy_ClipInputs */
/** @typedef {{}} Effect_Timeline_Drag_Loop_EndInputs */
/** @typedef {{ duration: NonNullable<unknown> }} Effect_Timeline_DurationInputs */
/** @typedef {{}} Effect_Timeline_Edit_ClipInputs */
/** @typedef {{}} Effect_Timeline_EmptyInputs */
/** @typedef {{ end: NonNullable<unknown>, gap: NonNullable<unknown> }} Effect_Timeline_End_GapInputs */
/** @typedef {{}} Effect_Timeline_FitInputs */
/** @typedef {{}} Effect_Timeline_LoopInputs */
/** @typedef {{}} Effect_Timeline_Loop_EffectInputs */
/** @typedef {{ value: NonNullable<unknown> }} Effect_Timeline_MiredsInputs */
/** @typedef {{}} Effect_Timeline_NativeInputs */
/** @typedef {{}} Effect_Timeline_Native_FallbackInputs */
/** @typedef {{}} Effect_Timeline_No_NativeInputs */
/** @typedef {{}} Effect_Timeline_No_Space_NewInputs */
/** @typedef {{}} Effect_Timeline_No_Space_PasteInputs */
/** @typedef {{}} Effect_Timeline_On_OffInputs */
/** @typedef {{}} Effect_Timeline_Paste_ClipInputs */
/** @typedef {{}} Effect_Timeline_Random_TransitionInputs */
/** @typedef {{}} Effect_Timeline_Remove_ClipInputs */
/** @typedef {{}} Effect_Timeline_Remove_TrackInputs */
/** @typedef {{}} Effect_Timeline_RequiredInputs */
/** @typedef {{}} Effect_Timeline_Resize_ClipInputs */
/** @typedef {{}} Effect_Timeline_Start_MsInputs */
/** @typedef {{}} Effect_Timeline_Start_Ms_AriaInputs */
/** @typedef {{}} Effect_Timeline_StateInputs */
/** @typedef {{}} Effect_Timeline_TitleInputs */
/** @typedef {{ number: NonNullable<unknown> }} Effect_Timeline_TrackInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effect_Timeline_Track_CountInputs */
/** @typedef {{}} Effect_Timeline_TracksInputs */
/** @typedef {{}} Effect_Timeline_TransitionInputs */
/** @typedef {{}} Effect_Timeline_Transition_AriaInputs */
/** @typedef {{}} Effect_Timeline_Transition_MaxInputs */
/** @typedef {{}} Effect_Timeline_Transition_Max_AriaInputs */
/** @typedef {{}} Effect_Timeline_Transition_MinInputs */
/** @typedef {{}} Effect_Timeline_Transition_Min_AriaInputs */
/** @typedef {{}} Effect_Timeline_Zoom_InInputs */
/** @typedef {{}} Effect_Timeline_Zoom_OutInputs */
/** @typedef {{}} Effect_Validation_Clip_Start_NegativeInputs */
/** @typedef {{}} Effect_Validation_Config_InvalidInputs */
/** @typedef {{}} Effect_Validation_Duration_NegativeInputs */
/** @typedef {{}} Effect_Validation_Loop_Duration_PositiveInputs */
/** @typedef {{}} Effect_Validation_Name_RequiredInputs */
/** @typedef {{}} Effect_Validation_OverlapInputs */
/** @typedef {{}} Effect_Validation_Past_LoopInputs */
/** @typedef {{}} Effect_Validation_Transition_InvalidInputs */
/** @typedef {{}} Effects_Column_Created_ByInputs */
/** @typedef {{}} Effects_Column_DetailsInputs */
/** @typedef {{}} Effects_Column_NameInputs */
/** @typedef {{}} Effects_Column_RequiredInputs */
/** @typedef {{}} Effects_Column_SourceInputs */
/** @typedef {{}} Effects_CreateInputs */
/** @typedef {{}} Effects_Create_FirstInputs */
/** @typedef {{}} Effects_Create_MoreInputs */
/** @typedef {{}} Effects_Create_ShortInputs */
/** @typedef {{}} Effects_CreatingInputs */
/** @typedef {{ name: NonNullable<unknown> }} Effects_Delete_DescriptionInputs */
/** @typedef {{}} Effects_Delete_Many_DescriptionInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effects_Delete_Many_TitleInputs */
/** @typedef {{}} Effects_Delete_TitleInputs */
/** @typedef {{}} Effects_EditInputs */
/** @typedef {{}} Effects_EmptyInputs */
/** @typedef {{}} Effects_Error_CreateInputs */
/** @typedef {{}} Effects_Error_DeleteInputs */
/** @typedef {{}} Effects_Error_Delete_ManyInputs */
/** @typedef {{}} Effects_Error_IconInputs */
/** @typedef {{}} Effects_Error_RenameInputs */
/** @typedef {{}} Effects_Hive_GroupInputs */
/** @typedef {{}} Effects_KindInputs */
/** @typedef {{}} Effects_LoopInputs */
/** @typedef {{}} Effects_Managed_ZigbeeInputs */
/** @typedef {{}} Effects_Name_PlaceholderInputs */
/** @typedef {{}} Effects_No_ConfirmationInputs */
/** @typedef {{}} Effects_No_MatchInputs */
/** @typedef {{}} Effects_No_Required_CapabilitiesInputs */
/** @typedef {{}} Effects_OnceInputs */
/** @typedef {{}} Effects_Pattern_DescriptionInputs */
/** @typedef {{}} Effects_Picker_DescriptionInputs */
/** @typedef {{}} Effects_Picker_TitleInputs */
/** @typedef {{}} Effects_RunInputs */
/** @typedef {{}} Effects_Run_DescriptionInputs */
/** @typedef {{}} Effects_Run_ZigbeeInputs */
/** @typedef {{}} Effects_SearchInputs */
/** @typedef {{ name: NonNullable<unknown> }} Effects_SelectInputs */
/** @typedef {{}} Effects_Select_EffectInputs */
/** @typedef {{}} Effects_SourceInputs */
/** @typedef {{}} Effects_Start_FailedInputs */
/** @typedef {{ confirmed: NonNullable<unknown>, total: NonNullable<unknown> }} Effects_Started_PartialInputs */
/** @typedef {{}} Effects_Stop_FailedInputs */
/** @typedef {{ name: NonNullable<unknown> }} Effects_Stop_NamedInputs */
/** @typedef {{ mode: NonNullable<unknown>, tracks: NonNullable<unknown>, clips: NonNullable<unknown> }} Effects_SummaryInputs */
/** @typedef {{}} Effects_Support_ConfirmedInputs */
/** @typedef {{}} Effects_Support_UnsupportedInputs */
/** @typedef {{}} Effects_Support_UntestedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effects_Supported_CountInputs */
/** @typedef {{}} Effects_Target_UnsupportedInputs */
/** @typedef {{}} Effects_TimelineInputs */
/** @typedef {{}} Effects_Timeline_DescriptionInputs */
/** @typedef {{}} Effects_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effects_Unconfirmed_CountInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effects_Unsupported_CountInputs */
/** @typedef {{ count: NonNullable<unknown> }} Effects_View_AllInputs */
/** @typedef {{}} Effects_Zigbee_EffectInputs */
/** @typedef {{}} Effects_Zigbee_GroupInputs */
/** @typedef {{ name: NonNullable<unknown> }} Entity_ActionsInputs */
/** @typedef {{}} Entity_Tag_RoomsInputs */
/** @typedef {{}} Error_Authentication_FailedInputs */
/** @typedef {{}} Error_Bad_RequestInputs */
/** @typedef {{}} Error_ConflictInputs */
/** @typedef {{}} Error_Go_BackInputs */
/** @typedef {{}} Error_Invalid_Bootstrap_TokenInputs */
/** @typedef {{}} Error_Not_FoundInputs */
/** @typedef {{}} Error_Not_Found_DetailInputs */
/** @typedef {{}} Error_Not_Found_TitleInputs */
/** @typedef {{}} Error_Page_DetailInputs */
/** @typedef {{}} Error_Page_TitleInputs */
/** @typedef {{}} Error_Password_Change_RequiredInputs */
/** @typedef {{ seconds: NonNullable<unknown> }} Error_Rate_LimitedInputs */
/** @typedef {{}} Error_UnauthenticatedInputs */
/** @typedef {{}} Error_ValidationInputs */
/** @typedef {{}} Field_ActionInputs */
/** @typedef {{}} Field_AvailabilityInputs */
/** @typedef {{}} Field_BatteryInputs */
/** @typedef {{}} Field_BreakdownInputs */
/** @typedef {{}} Field_BrightnessInputs */
/** @typedef {{}} Field_ColorInputs */
/** @typedef {{}} Field_Color_TemperatureInputs */
/** @typedef {{}} Field_ContactInputs */
/** @typedef {{}} Field_Created_ByInputs */
/** @typedef {{}} Field_CurrentInputs */
/** @typedef {{}} Field_DeviceInputs */
/** @typedef {{}} Field_Device_PostureInputs */
/** @typedef {{}} Field_Device_UptimeInputs */
/** @typedef {{}} Field_DisabledInputs */
/** @typedef {{}} Field_EffectInputs */
/** @typedef {{}} Field_EmptyInputs */
/** @typedef {{}} Field_EnabledInputs */
/** @typedef {{}} Field_EnergyInputs */
/** @typedef {{}} Field_Fan_ModeInputs */
/** @typedef {{}} Field_HumidityInputs */
/** @typedef {{}} Field_Humidity_CalibrationInputs */
/** @typedef {{}} Field_Hvac_ModeInputs */
/** @typedef {{}} Field_IlluminanceInputs */
/** @typedef {{}} Field_Last_PollInputs */
/** @typedef {{}} Field_Last_SeenInputs */
/** @typedef {{}} Field_Link_QualityInputs */
/** @typedef {{}} Field_Managed_ByInputs */
/** @typedef {{}} Field_MembersInputs */
/** @typedef {{}} Field_Missed_PollsInputs */
/** @typedef {{}} Field_NameInputs */
/** @typedef {{}} Field_NewInputs */
/** @typedef {{}} Field_OccupancyInputs */
/** @typedef {{}} Field_OnInputs */
/** @typedef {{}} Field_OrientationInputs */
/** @typedef {{}} Field_PowerInputs */
/** @typedef {{}} Field_Power_On_BehaviorInputs */
/** @typedef {{}} Field_PresenceInputs */
/** @typedef {{}} Field_PressureInputs */
/** @typedef {{}} Field_Rooms_GroupsInputs */
/** @typedef {{}} Field_SourceInputs */
/** @typedef {{}} Field_StateInputs */
/** @typedef {{}} Field_SwingInputs */
/** @typedef {{}} Field_Target_TemperatureInputs */
/** @typedef {{}} Field_TemperatureInputs */
/** @typedef {{}} Field_Temperature_CalibrationInputs */
/** @typedef {{}} Field_TransitionInputs */
/** @typedef {{}} Field_TypeInputs */
/** @typedef {{}} Field_VoltageInputs */
/** @typedef {{}} Field_Wifi_SignalInputs */
/** @typedef {{}} Group_AddInputs */
/** @typedef {{}} Group_Add_DescriptionInputs */
/** @typedef {{}} Group_Add_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Group_Add_NamedInputs */
/** @typedef {{}} Group_Add_Search_DescriptionInputs */
/** @typedef {{}} Group_CreateInputs */
/** @typedef {{}} Group_Create_DescriptionInputs */
/** @typedef {{}} Group_Create_FailedInputs */
/** @typedef {{}} Group_Create_FirstInputs */
/** @typedef {{}} Group_Create_MoreInputs */
/** @typedef {{}} Group_CreatingInputs */
/** @typedef {{}} Group_DeleteInputs */
/** @typedef {{}} Group_Delete_DescriptionInputs */
/** @typedef {{}} Group_Delete_FailedInputs */
/** @typedef {{}} Group_Delete_Many_DescriptionInputs */
/** @typedef {{}} Group_Delete_Many_FailedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Group_Delete_Many_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Group_Delete_NamedInputs */
/** @typedef {{}} Group_EditInputs */
/** @typedef {{}} Group_GenericInputs */
/** @typedef {{}} Group_Managed_ZigbeeInputs */
/** @typedef {{}} Group_Member_AddInputs */
/** @typedef {{}} Group_Members_EmptyInputs */
/** @typedef {{}} Group_Members_NoneInputs */
/** @typedef {{}} Group_NameInputs */
/** @typedef {{}} Group_No_MatchInputs */
/** @typedef {{}} Group_NoneInputs */
/** @typedef {{}} Group_Rename_FailedInputs */
/** @typedef {{}} Group_Save_FailedInputs */
/** @typedef {{}} Group_SearchInputs */
/** @typedef {{}} Group_TagsInputs */
/** @typedef {{}} Group_Tags_AboutInputs */
/** @typedef {{}} Group_Tags_HelpInputs */
/** @typedef {{}} Guest_Login_FailedInputs */
/** @typedef {{}} Guest_LogoutInputs */
/** @typedef {{}} Guest_Mode_GuestInputs */
/** @typedef {{}} Guest_Mode_UserInputs */
/** @typedef {{}} Guest_NameInputs */
/** @typedef {{}} Guest_Sign_In_TitleInputs */
/** @typedef {{}} Guest_UnavailableInputs */
/** @typedef {{}} Guests_AddInputs */
/** @typedef {{}} Guests_Add_ShortInputs */
/** @typedef {{}} Guests_Copy_Sign_In_LinkInputs */
/** @typedef {{}} Guests_Create_DescriptionInputs */
/** @typedef {{}} Guests_Create_FailedInputs */
/** @typedef {{}} Guests_CustomInputs */
/** @typedef {{}} Guests_Custom_DurationInputs */
/** @typedef {{}} Guests_DaysInputs */
/** @typedef {{ name: NonNullable<unknown> }} Guests_Delete_DescriptionInputs */
/** @typedef {{}} Guests_Delete_FailedInputs */
/** @typedef {{}} Guests_Delete_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Guests_DeletedInputs */
/** @typedef {{}} Guests_DurationInputs */
/** @typedef {{ time: NonNullable<unknown> }} Guests_ExpiresInputs */
/** @typedef {{}} Guests_ExtendInputs */
/** @typedef {{ name: NonNullable<unknown> }} Guests_Extend_DescriptionInputs */
/** @typedef {{}} Guests_Extend_FailedInputs */
/** @typedef {{}} Guests_Extend_MaximumInputs */
/** @typedef {{ name: NonNullable<unknown> }} Guests_ExtendedInputs */
/** @typedef {{}} Guests_Four_HoursInputs */
/** @typedef {{}} Guests_HoursInputs */
/** @typedef {{}} Guests_One_DayInputs */
/** @typedef {{}} Guests_One_HourInputs */
/** @typedef {{}} Guests_Sign_In_Link_Copy_FailedInputs */
/** @typedef {{}} Guests_TypeInputs */
/** @typedef {{}} History_All_HiddenInputs */
/** @typedef {{}} History_Dismiss_ReadingInputs */
/** @typedef {{}} History_EndInputs */
/** @typedef {{ count: NonNullable<unknown> }} History_Last_HoursInputs */
/** @typedef {{}} History_Load_FailedInputs */
/** @typedef {{}} History_Loading_MoreInputs */
/** @typedef {{}} History_No_SamplesInputs */
/** @typedef {{}} History_ResolutionInputs */
/** @typedef {{}} History_Resolution_AutoInputs */
/** @typedef {{ count: NonNullable<unknown> }} History_Resolution_DaysInputs */
/** @typedef {{ count: NonNullable<unknown> }} History_Resolution_HoursInputs */
/** @typedef {{ count: NonNullable<unknown> }} History_Resolution_MinutesInputs */
/** @typedef {{}} History_Unknown_Before_FirstInputs */
/** @typedef {{}} History_View_MoreInputs */
/** @typedef {{}} Icon_ChangeInputs */
/** @typedef {{}} Icon_Change_FailedInputs */
/** @typedef {{}} Icon_ClearInputs */
/** @typedef {{}} Icon_NoneInputs */
/** @typedef {{}} Icon_SearchInputs */
/** @typedef {{}} Integration_How_To_ConnectInputs */
/** @typedef {{}} Integration_Managed_CredentialInputs */
/** @typedef {{}} Integration_Sync_DevicesInputs */
/** @typedef {{}} Integrations_AddInputs */
/** @typedef {{}} Integrations_Add_DescriptionInputs */
/** @typedef {{}} Integrations_Add_ShortInputs */
/** @typedef {{}} Integrations_ConfigureInputs */
/** @typedef {{}} Integrations_DeleteInputs */
/** @typedef {{}} Integrations_Delete_ClaudeInputs */
/** @typedef {{}} Integrations_Delete_DreameInputs */
/** @typedef {{}} Integrations_Delete_FailedInputs */
/** @typedef {{}} Integrations_Delete_GenericInputs */
/** @typedef {{}} Integrations_Delete_Keep_DevicesInputs */
/** @typedef {{}} Integrations_Delete_LifxInputs */
/** @typedef {{}} Integrations_Delete_Remove_DevicesInputs */
/** @typedef {{}} Integrations_Delete_TitleInputs */
/** @typedef {{}} Integrations_Delete_TuyaInputs */
/** @typedef {{}} Integrations_Delete_Zigbee2mqttInputs */
/** @typedef {{}} Integrations_Description_DreameInputs */
/** @typedef {{}} Integrations_Description_GenericInputs */
/** @typedef {{}} Integrations_Description_TuyaInputs */
/** @typedef {{}} Integrations_Description_Zigbee2mqttInputs */
/** @typedef {{}} Integrations_EmptyInputs */
/** @typedef {{}} Integrations_No_MatchInputs */
/** @typedef {{}} Integrations_None_AvailableInputs */
/** @typedef {{}} Integrations_SearchInputs */
/** @typedef {{}} Integrations_Status_ConnectedInputs */
/** @typedef {{}} Integrations_Status_DisabledInputs */
/** @typedef {{}} Inventory_AddInputs */
/** @typedef {{}} Inventory_CapsInputs */
/** @typedef {{ name: NonNullable<unknown> }} Inventory_DetailsInputs */
/** @typedef {{}} Inventory_EmptyInputs */
/** @typedef {{}} Inventory_InInputs */
/** @typedef {{}} Inventory_OutInputs */
/** @typedef {{}} Inventory_RefreshInputs */
/** @typedef {{}} Inventory_Save_FailedInputs */
/** @typedef {{}} Inventory_Sync_FailedInputs */
/** @typedef {{}} Language_EnglishInputs */
/** @typedef {{}} Language_RussianInputs */
/** @typedef {{}} Language_SwedishInputs */
/** @typedef {{}} Lifx_AddressesInputs */
/** @typedef {{}} Lifx_Connect_MissingInputs */
/** @typedef {{}} Lifx_Connect_NetworkInputs */
/** @typedef {{}} Lifx_Connect_SaveInputs */
/** @typedef {{}} Lifx_DescriptionInputs */
/** @typedef {{}} Lifx_NameInputs */
/** @typedef {{}} Logs_LiveInputs */
/** @typedef {{}} Logs_PausedInputs */
/** @typedef {{}} Logs_SearchInputs */
/** @typedef {{}} Maintenance_Battery_ActionInputs */
/** @typedef {{ name: NonNullable<unknown>, value: NonNullable<unknown> }} Maintenance_Battery_DetailInputs */
/** @typedef {{ name: NonNullable<unknown>, value: NonNullable<unknown> }} Maintenance_Cleaning_DetailInputs */
/** @typedef {{}} Maintenance_Completion_FailedInputs */
/** @typedef {{}} Maintenance_Correct_PostureInputs */
/** @typedef {{}} Maintenance_EmptyInputs */
/** @typedef {{}} Maintenance_Filter_DeviceInputs */
/** @typedef {{}} Maintenance_Filter_Device_TypeInputs */
/** @typedef {{}} Maintenance_Filter_KindInputs */
/** @typedef {{}} Maintenance_Filter_StatusInputs */
/** @typedef {{}} Maintenance_Firmware_ActionInputs */
/** @typedef {{ version: NonNullable<unknown>, name: NonNullable<unknown> }} Maintenance_Firmware_DetailInputs */
/** @typedef {{}} Maintenance_Free_StorageInputs */
/** @typedef {{}} Maintenance_Group_BatteriesInputs */
/** @typedef {{}} Maintenance_Group_CleaningInputs */
/** @typedef {{}} Maintenance_Group_PostureInputs */
/** @typedef {{}} Maintenance_Group_SystemInputs */
/** @typedef {{}} Maintenance_Group_UpdatesInputs */
/** @typedef {{}} Maintenance_LoadingInputs */
/** @typedef {{}} Maintenance_Mark_All_DoneInputs */
/** @typedef {{}} Maintenance_Mark_DoneInputs */
/** @typedef {{}} Maintenance_No_MatchInputs */
/** @typedef {{}} Maintenance_OpenInputs */
/** @typedef {{}} Maintenance_Posture_ActionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Maintenance_Posture_DetailInputs */
/** @typedef {{}} Maintenance_Replace_BatteryInputs */
/** @typedef {{}} Maintenance_SearchInputs */
/** @typedef {{}} Maintenance_Status_DisabledInputs */
/** @typedef {{}} Maintenance_Status_OfflineInputs */
/** @typedef {{}} Maintenance_Status_OnlineInputs */
/** @typedef {{}} Maintenance_Status_SystemInputs */
/** @typedef {{ path: NonNullable<unknown>, value: NonNullable<unknown> }} Maintenance_Storage_DetailInputs */
/** @typedef {{}} Maintenance_Type_ColorInputs */
/** @typedef {{}} Maintenance_Type_FirmwareInputs */
/** @typedef {{}} Maintenance_Type_PostureInputs */
/** @typedef {{}} Maintenance_Type_StorageInputs */
/** @typedef {{}} Maintenance_Upgrade_FirmwareInputs */
/** @typedef {{}} Maintenance_View_DeviceInputs */
/** @typedef {{}} Map_Add_SelectionInputs */
/** @typedef {{}} Map_Add_Selection_HintInputs */
/** @typedef {{}} Map_Add_Selection_StopInputs */
/** @typedef {{}} Map_AttachedInputs */
/** @typedef {{}} Map_Blocks_LightInputs */
/** @typedef {{}} Map_Brush_CustomInputs */
/** @typedef {{}} Map_Brush_LargerInputs */
/** @typedef {{}} Map_Brush_NoneInputs */
/** @typedef {{ value: NonNullable<unknown> }} Map_Brush_PaintsInputs */
/** @typedef {{}} Map_Brush_SmallerInputs */
/** @typedef {{}} Map_Brush_Turns_OffInputs */
/** @typedef {{}} Map_Brush_Turns_OnInputs */
/** @typedef {{}} Map_Clear_Measurements_As_You_GoInputs */
/** @typedef {{}} Map_Conflict_ConfirmInputs */
/** @typedef {{ name: NonNullable<unknown> }} Map_Conflict_DescriptionInputs */
/** @typedef {{}} Map_Conflict_MarkersInputs */
/** @typedef {{}} Map_Conflict_TitleInputs */
/** @typedef {{}} Map_Copy_Selected_WallsInputs */
/** @typedef {{}} Map_Default_NameInputs */
/** @typedef {{}} Map_Delete_RoomInputs */
/** @typedef {{}} Map_Detach_SensorInputs */
/** @typedef {{}} Map_Detach_Sensor_FirstInputs */
/** @typedef {{}} Map_Detached_RoomsInputs */
/** @typedef {{ count: NonNullable<unknown> }} Map_Device_CountInputs */
/** @typedef {{ placed: NonNullable<unknown>, total: NonNullable<unknown> }} Map_Devices_PlacedInputs */
/** @typedef {{}} Map_DiscardInputs */
/** @typedef {{}} Map_Discard_DescriptionInputs */
/** @typedef {{}} Map_Discard_Detached_RoomInputs */
/** @typedef {{}} Map_Discard_TitleInputs */
/** @typedef {{}} Map_Door_Sensor_ConflictInputs */
/** @typedef {{}} Map_Drag_Device_GroupInputs */
/** @typedef {{}} Map_DuplicateInputs */
/** @typedef {{}} Map_Editor_LabelInputs */
/** @typedef {{}} Map_EmptyInputs */
/** @typedef {{}} Map_Empty_HelpInputs */
/** @typedef {{}} Map_Error_Apply_SceneInputs */
/** @typedef {{}} Map_Error_Display_ColorInputs */
/** @typedef {{}} Map_Error_SaveInputs */
/** @typedef {{}} Map_Error_Stop_SceneInputs */
/** @typedef {{}} Map_Flip_HingeInputs */
/** @typedef {{}} Map_Flip_SwingInputs */
/** @typedef {{}} Map_Frame_PlanInputs */
/** @typedef {{}} Map_FurnitureInputs */
/** @typedef {{}} Map_Furniture_ArmchairInputs */
/** @typedef {{}} Map_Furniture_BathtubInputs */
/** @typedef {{}} Map_Furniture_Bed_DoubleInputs */
/** @typedef {{}} Map_Furniture_Bed_MediumInputs */
/** @typedef {{}} Map_Furniture_Bed_SingleInputs */
/** @typedef {{}} Map_Furniture_BoxInputs */
/** @typedef {{}} Map_Furniture_DescriptionInputs */
/** @typedef {{}} Map_Furniture_EllipseInputs */
/** @typedef {{}} Map_Furniture_Group_BedsInputs */
/** @typedef {{}} Map_Furniture_Group_FixturesInputs */
/** @typedef {{}} Map_Furniture_Group_ShapesInputs */
/** @typedef {{}} Map_Furniture_Group_SofasInputs */
/** @typedef {{}} Map_Furniture_SinkInputs */
/** @typedef {{}} Map_Furniture_SofaInputs */
/** @typedef {{}} Map_Furniture_Sofa_CenterInputs */
/** @typedef {{}} Map_Furniture_Sofa_CornerInputs */
/** @typedef {{}} Map_Furniture_Sofa_SideInputs */
/** @typedef {{}} Map_Furniture_ToiletInputs */
/** @typedef {{}} Map_Go_To_DeviceInputs */
/** @typedef {{}} Map_Go_To_GroupInputs */
/** @typedef {{}} Map_Hide_Cleaning_TrailsInputs */
/** @typedef {{}} Map_Hide_Neighbour_LinksInputs */
/** @typedef {{ provider: NonNullable<unknown> }} Map_Hide_Provider_MeshInputs */
/** @typedef {{ name: NonNullable<unknown> }} Map_Inside_PieceInputs */
/** @typedef {{}} Map_Keep_Corners_SquareInputs */
/** @typedef {{}} Map_Keep_MeasurementsInputs */
/** @typedef {{}} Map_Lets_Light_ThroughInputs */
/** @typedef {{}} Map_Link_RoomInputs */
/** @typedef {{}} Map_Link_Room_DescriptionInputs */
/** @typedef {{}} Map_Link_Room_ShortInputs */
/** @typedef {{}} Map_LinkedInputs */
/** @typedef {{}} Map_Lock_RoomInputs */
/** @typedef {{ time: NonNullable<unknown> }} Map_Mesh_ScannedInputs */
/** @typedef {{}} Map_Move_Corners_FreelyInputs */
/** @typedef {{ name: NonNullable<unknown>, count: NonNullable<unknown> }} Map_Named_And_MoreInputs */
/** @typedef {{}} Map_No_Devices_RoomInputs */
/** @typedef {{}} Map_Nothing_CopiedInputs */
/** @typedef {{}} Map_Open_DeviceInputs */
/** @typedef {{}} Map_Paint_BrushInputs */
/** @typedef {{ value: NonNullable<unknown> }} Map_Paint_ColorInputs */
/** @typedef {{}} Map_Paint_Lights_OffInputs */
/** @typedef {{}} Map_Paint_Lights_OnInputs */
/** @typedef {{ value: NonNullable<unknown> }} Map_Paint_TemperatureInputs */
/** @typedef {{}} Map_Paste_Copied_WallsInputs */
/** @typedef {{}} Map_PlacedInputs */
/** @typedef {{}} Map_RedoInputs */
/** @typedef {{}} Map_Remove_AttachInputs */
/** @typedef {{}} Map_Remove_From_MapInputs */
/** @typedef {{}} Map_Remove_From_PlanInputs */
/** @typedef {{}} Map_Remove_OpeningInputs */
/** @typedef {{}} Map_RenameInputs */
/** @typedef {{}} Map_Replace_AttachInputs */
/** @typedef {{}} Map_Room_FallbackInputs */
/** @typedef {{}} Map_Room_Label_PlaceholderInputs */
/** @typedef {{}} Map_RoomsInputs */
/** @typedef {{}} Map_Select_Walls_To_CopyInputs */
/** @typedef {{}} Map_Sensor_Conflict_DescriptionInputs */
/** @typedef {{}} Map_Set_Display_ColorInputs */
/** @typedef {{}} Map_Show_Cleaning_TrailsInputs */
/** @typedef {{}} Map_Show_Neighbour_LinksInputs */
/** @typedef {{ provider: NonNullable<unknown> }} Map_Show_Provider_MeshInputs */
/** @typedef {{}} Map_Snap_LabelInputs */
/** @typedef {{}} Map_Snap_OffInputs */
/** @typedef {{}} Map_Snap_OnInputs */
/** @typedef {{}} Map_ThicknessInputs */
/** @typedef {{}} Map_TitleInputs */
/** @typedef {{}} Map_Tool_AreaInputs */
/** @typedef {{}} Map_Tool_Cased_OpeningInputs */
/** @typedef {{}} Map_Tool_Cut_OpeningInputs */
/** @typedef {{}} Map_Tool_DoorInputs */
/** @typedef {{}} Map_Tool_Draw_WallsInputs */
/** @typedef {{}} Map_Tool_LengthInputs */
/** @typedef {{}} Map_Tool_MeasureInputs */
/** @typedef {{}} Map_Tool_MoveInputs */
/** @typedef {{}} Map_Tool_ResizeInputs */
/** @typedef {{}} Map_Tool_RotateInputs */
/** @typedef {{}} Map_Tool_SelectInputs */
/** @typedef {{}} Map_Tool_Stamp_RoomInputs */
/** @typedef {{}} Map_Tool_WindowInputs */
/** @typedef {{}} Map_UndoInputs */
/** @typedef {{}} Map_Unlink_RoomInputs */
/** @typedef {{}} Map_Unlock_RoomInputs */
/** @typedef {{}} Map_View_ConnectivityInputs */
/** @typedef {{}} Map_View_LightInputs */
/** @typedef {{}} Map_View_PickerInputs */
/** @typedef {{}} Map_View_TemperatureInputs */
/** @typedef {{}} Map_Wall_Thickness_AriaInputs */
/** @typedef {{}} Member_Add_FailedInputs */
/** @typedef {{}} Member_EmptyInputs */
/** @typedef {{ count: NonNullable<unknown> }} Member_MoreInputs */
/** @typedef {{}} Member_SearchInputs */
/** @typedef {{}} Nav_ActionInputs */
/** @typedef {{ count: NonNullable<unknown> }} Nav_Active_AlarmsInputs */
/** @typedef {{}} Nav_ActivityInputs */
/** @typedef {{}} Nav_AlarmsInputs */
/** @typedef {{}} Nav_AuditInputs */
/** @typedef {{}} Nav_AutomationsInputs */
/** @typedef {{}} Nav_ChatInputs */
/** @typedef {{}} Nav_DashboardInputs */
/** @typedef {{}} Nav_Data_ViewerInputs */
/** @typedef {{}} Nav_DevicesInputs */
/** @typedef {{}} Nav_EffectsInputs */
/** @typedef {{}} Nav_GroupsInputs */
/** @typedef {{}} Nav_IntegrationsInputs */
/** @typedef {{ name: NonNullable<unknown> }} Nav_Log_OutInputs */
/** @typedef {{}} Nav_LogsInputs */
/** @typedef {{}} Nav_MaintenanceInputs */
/** @typedef {{ count: NonNullable<unknown> }} Nav_Maintenance_TasksInputs */
/** @typedef {{}} Nav_MapInputs */
/** @typedef {{}} Nav_MenuInputs */
/** @typedef {{}} Nav_MonitoringInputs */
/** @typedef {{}} Nav_ProfileInputs */
/** @typedef {{}} Nav_RoomsInputs */
/** @typedef {{}} Nav_ScenesInputs */
/** @typedef {{}} Nav_SettingsInputs */
/** @typedef {{ name: NonNullable<unknown> }} Nav_Signed_In_AsInputs */
/** @typedef {{}} Nav_SystemInputs */
/** @typedef {{}} Nav_ThingsInputs */
/** @typedef {{}} Nav_UsersInputs */
/** @typedef {{}} Nav_WebhooksInputs */
/** @typedef {{}} Passkey_AddInputs */
/** @typedef {{}} Passkey_Add_HelpInputs */
/** @typedef {{ date: NonNullable<unknown> }} Passkey_AddedInputs */
/** @typedef {{}} Passkey_Already_AddedInputs */
/** @typedef {{}} Passkey_Confirmation_FailedInputs */
/** @typedef {{}} Passkey_EmptyInputs */
/** @typedef {{}} Passkey_FailedInputs */
/** @typedef {{}} Passkey_FallbackInputs */
/** @typedef {{}} Passkey_Load_FailedInputs */
/** @typedef {{}} Passkey_LoginInputs */
/** @typedef {{}} Passkey_NameInputs */
/** @typedef {{}} Passkey_OrInputs */
/** @typedef {{}} Passkey_Password_InsteadInputs */
/** @typedef {{}} Passkey_RemoveInputs */
/** @typedef {{ name: NonNullable<unknown> }} Passkey_Remove_HelpInputs */
/** @typedef {{ name: NonNullable<unknown> }} Passkey_Remove_LabelInputs */
/** @typedef {{}} Passkey_RenameInputs */
/** @typedef {{}} Passkey_Rename_HelpInputs */
/** @typedef {{ name: NonNullable<unknown> }} Passkey_Rename_LabelInputs */
/** @typedef {{}} Passkey_Save_FailedInputs */
/** @typedef {{}} Passkey_TitleInputs */
/** @typedef {{}} Passkey_UnavailableInputs */
/** @typedef {{}} Passkey_UnusedInputs */
/** @typedef {{ date: NonNullable<unknown> }} Passkey_UsedInputs */
/** @typedef {{}} Passkey_VerifyInputs */
/** @typedef {{}} Passkey_Verify_InsteadInputs */
/** @typedef {{ span: NonNullable<unknown> }} Path_SpanInputs */
/** @typedef {{}} Pattern_AddInputs */
/** @typedef {{}} Pattern_AmberInputs */
/** @typedef {{}} Pattern_AngleInputs */
/** @typedef {{}} Pattern_ApplyInputs */
/** @typedef {{}} Pattern_BendInputs */
/** @typedef {{}} Pattern_BlossomInputs */
/** @typedef {{}} Pattern_BounceInputs */
/** @typedef {{}} Pattern_BreatheInputs */
/** @typedef {{}} Pattern_ChaseInputs */
/** @typedef {{}} Pattern_CycleInputs */
/** @typedef {{}} Pattern_ExpandInputs */
/** @typedef {{}} Pattern_FillInputs */
/** @typedef {{}} Pattern_FlowInputs */
/** @typedef {{}} Pattern_ForestInputs */
/** @typedef {{}} Pattern_GradientInputs */
/** @typedef {{}} Pattern_HexInputs */
/** @typedef {{}} Pattern_LayoutInputs */
/** @typedef {{}} Pattern_MasterInputs */
/** @typedef {{}} Pattern_MirrorInputs */
/** @typedef {{}} Pattern_MotionInputs */
/** @typedef {{}} Pattern_NameInputs */
/** @typedef {{}} Pattern_Next_StopInputs */
/** @typedef {{}} Pattern_NoneInputs */
/** @typedef {{}} Pattern_OceanInputs */
/** @typedef {{}} Pattern_PaintInputs */
/** @typedef {{}} Pattern_Paint_HintInputs */
/** @typedef {{}} Pattern_PathInputs */
/** @typedef {{}} Pattern_PauseInputs */
/** @typedef {{}} Pattern_PlayInputs */
/** @typedef {{}} Pattern_PositionInputs */
/** @typedef {{}} Pattern_PositionsInputs */
/** @typedef {{}} Pattern_PresetsInputs */
/** @typedef {{}} Pattern_Prev_StopInputs */
/** @typedef {{}} Pattern_PreviewInputs */
/** @typedef {{}} Pattern_RainbowInputs */
/** @typedef {{}} Pattern_Remove_StopInputs */
/** @typedef {{}} Pattern_RepeatInputs */
/** @typedef {{}} Pattern_ReverseInputs */
/** @typedef {{}} Pattern_SaveInputs */
/** @typedef {{ index: NonNullable<unknown>, total: NonNullable<unknown> }} Pattern_SelectedInputs */
/** @typedef {{}} Pattern_SolidInputs */
/** @typedef {{}} Pattern_StaticInputs */
/** @typedef {{ index: NonNullable<unknown> }} Pattern_StopInputs */
/** @typedef {{}} Pattern_SunsetInputs */
/** @typedef {{}} Pattern_SweepInputs */
/** @typedef {{}} Pattern_WaveInputs */
/** @typedef {{}} Pattern_WidthInputs */
/** @typedef {{ index: NonNullable<unknown> }} Pattern_ZoneInputs */
/** @typedef {{ count: NonNullable<unknown> }} Pattern_Zone_CountInputs */
/** @typedef {{}} Profile_AccountInputs */
/** @typedef {{}} Profile_Avatar_Clear_FailedInputs */
/** @typedef {{ size: NonNullable<unknown> }} Profile_Avatar_HelpInputs */
/** @typedef {{ size: NonNullable<unknown> }} Profile_Avatar_Too_LargeInputs */
/** @typedef {{}} Profile_Avatar_Upload_FailedInputs */
/** @typedef {{}} Profile_Change_AvatarInputs */
/** @typedef {{}} Profile_Change_PasswordInputs */
/** @typedef {{}} Profile_Current_PasswordInputs */
/** @typedef {{}} Profile_Display_NameInputs */
/** @typedef {{}} Profile_Display_Name_EmptyInputs */
/** @typedef {{}} Profile_HapticsInputs */
/** @typedef {{}} Profile_Haptics_AboutInputs */
/** @typedef {{}} Profile_Haptics_EnableInputs */
/** @typedef {{}} Profile_Haptics_HelpInputs */
/** @typedef {{}} Profile_Haptics_Update_FailedInputs */
/** @typedef {{}} Profile_LanguageInputs */
/** @typedef {{}} Profile_Language_AboutInputs */
/** @typedef {{}} Profile_Language_HelpInputs */
/** @typedef {{}} Profile_Language_Update_FailedInputs */
/** @typedef {{}} Profile_Login_AgainInputs */
/** @typedef {{}} Profile_Member_SinceInputs */
/** @typedef {{}} Profile_Name_Update_FailedInputs */
/** @typedef {{}} Profile_Password_Change_FailedInputs */
/** @typedef {{}} Profile_Password_DescriptionInputs */
/** @typedef {{}} Profile_PreferencesInputs */
/** @typedef {{}} Profile_RemovingInputs */
/** @typedef {{}} Profile_Sign_Out_DescriptionInputs */
/** @typedef {{}} Profile_Sign_Out_EverywhereInputs */
/** @typedef {{}} Profile_Sign_Out_FailedInputs */
/** @typedef {{}} Profile_Sign_Out_SuccessInputs */
/** @typedef {{}} Profile_Signing_OutInputs */
/** @typedef {{}} Profile_Temperature_AboutInputs */
/** @typedef {{}} Profile_Temperature_CelsiusInputs */
/** @typedef {{}} Profile_Temperature_FahrenheitInputs */
/** @typedef {{}} Profile_Temperature_HelpInputs */
/** @typedef {{}} Profile_Temperature_UnitInputs */
/** @typedef {{}} Profile_Temperature_Update_FailedInputs */
/** @typedef {{}} Profile_ThemeInputs */
/** @typedef {{}} Profile_Theme_AboutInputs */
/** @typedef {{}} Profile_Theme_DarkInputs */
/** @typedef {{}} Profile_Theme_HelpInputs */
/** @typedef {{}} Profile_Theme_LightInputs */
/** @typedef {{}} Profile_Theme_Update_FailedInputs */
/** @typedef {{}} Profile_Time_12_HourInputs */
/** @typedef {{}} Profile_Time_24_HourInputs */
/** @typedef {{}} Profile_Time_FormatInputs */
/** @typedef {{}} Profile_Time_Format_AboutInputs */
/** @typedef {{}} Profile_Time_Format_HelpInputs */
/** @typedef {{}} Profile_Time_Update_FailedInputs */
/** @typedef {{}} Profile_UsernameInputs */
/** @typedef {{}} Remove_All_DevicesInputs */
/** @typedef {{ name: NonNullable<unknown> }} Remove_Device_FailedInputs */
/** @typedef {{}} Remove_Devices_FailedInputs */
/** @typedef {{}} Remove_From_HiveInputs */
/** @typedef {{ count: NonNullable<unknown> }} Remove_ImpactInputs */
/** @typedef {{ value: NonNullable<unknown> }} Remove_TypeInputs */
/** @typedef {{}} Remove_WarningInputs */
/** @typedef {{}} Room_AddInputs */
/** @typedef {{}} Room_Add_DescriptionInputs */
/** @typedef {{}} Room_Add_Device_GroupInputs */
/** @typedef {{}} Room_Add_GenericInputs */
/** @typedef {{ name: NonNullable<unknown> }} Room_Add_NamedInputs */
/** @typedef {{}} Room_Add_Search_DescriptionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Room_Adjust_ColorInputs */
/** @typedef {{}} Room_AppliancesInputs */
/** @typedef {{}} Room_CreateInputs */
/** @typedef {{}} Room_Create_DescriptionInputs */
/** @typedef {{}} Room_Create_FailedInputs */
/** @typedef {{}} Room_Create_FirstInputs */
/** @typedef {{}} Room_Create_MoreInputs */
/** @typedef {{}} Room_CreatingInputs */
/** @typedef {{}} Room_DeleteInputs */
/** @typedef {{}} Room_Delete_DescriptionInputs */
/** @typedef {{}} Room_Delete_FailedInputs */
/** @typedef {{}} Room_Delete_Many_DescriptionInputs */
/** @typedef {{}} Room_Delete_Many_FailedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Room_Delete_Many_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Room_Delete_NamedInputs */
/** @typedef {{}} Room_Drawer_DescriptionInputs */
/** @typedef {{}} Room_EditInputs */
/** @typedef {{}} Room_GenericInputs */
/** @typedef {{}} Room_LightsInputs */
/** @typedef {{}} Room_Members_EmptyInputs */
/** @typedef {{}} Room_NameInputs */
/** @typedef {{}} Room_No_MatchInputs */
/** @typedef {{}} Room_NoneInputs */
/** @typedef {{}} Room_Rename_FailedInputs */
/** @typedef {{}} Room_Save_FailedInputs */
/** @typedef {{}} Room_SearchInputs */
/** @typedef {{}} Saved_Automation_Reload_FailedInputs */
/** @typedef {{}} Saved_Scene_Deactivation_FailedInputs */
/** @typedef {{}} Saved_Timezone_FailedInputs */
/** @typedef {{}} Scene_Action_ApplyInputs */
/** @typedef {{}} Scene_Action_StopInputs */
/** @typedef {{}} Scene_Add_SourceInputs */
/** @typedef {{}} Scene_BackInputs */
/** @typedef {{}} Scene_Choose_IconInputs */
/** @typedef {{}} Scene_Create_Add_SelectorInputs */
/** @typedef {{}} Scene_Create_BreadcrumbInputs */
/** @typedef {{}} Scene_Create_BuildingInputs */
/** @typedef {{}} Scene_Create_CreatingInputs */
/** @typedef {{}} Scene_Create_Error_Choose_VibeInputs */
/** @typedef {{}} Scene_Create_Error_CreateInputs */
/** @typedef {{}} Scene_Create_Full_ColorInputs */
/** @typedef {{}} Scene_Create_Loading_GalleryInputs */
/** @typedef {{}} Scene_Create_Name_PlaceholderInputs */
/** @typedef {{}} Scene_Create_No_GalleryInputs */
/** @typedef {{}} Scene_Create_Photo_AtmosphereInputs */
/** @typedef {{}} Scene_Create_Photo_FormatsInputs */
/** @typedef {{}} Scene_Create_Photo_PrivacyInputs */
/** @typedef {{}} Scene_Create_Supporting_DescriptionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Create_Turn_OnInputs */
/** @typedef {{}} Scene_Create_Vibe_Preview_EmptyInputs */
/** @typedef {{}} Scene_Create_Whites_OnlyInputs */
/** @typedef {{}} Scene_Editor_AddInputs */
/** @typedef {{}} Scene_Editor_Add_Lighting_TargetsInputs */
/** @typedef {{}} Scene_Editor_Add_SelectorInputs */
/** @typedef {{}} Scene_Editor_Add_SupportingInputs */
/** @typedef {{}} Scene_Editor_Add_Supporting_DescriptionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Adjust_DeviceInputs */
/** @typedef {{}} Scene_Editor_BrightnessInputs */
/** @typedef {{}} Scene_Editor_CaptureInputs */
/** @typedef {{}} Scene_Editor_Capture_AllInputs */
/** @typedef {{}} Scene_Editor_ChangeInputs */
/** @typedef {{}} Scene_Editor_Change_SourceInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Choose_EffectInputs */
/** @typedef {{}} Scene_Editor_Choose_TargetsInputs */
/** @typedef {{}} Scene_Editor_ClearInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Clear_OverrideInputs */
/** @typedef {{}} Scene_Editor_ColorInputs */
/** @typedef {{}} Scene_Editor_DevicesInputs */
/** @typedef {{}} Scene_Editor_DoneInputs */
/** @typedef {{}} Scene_Editor_EditInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Edit_ItemInputs */
/** @typedef {{}} Scene_Editor_Edit_SelectorInputs */
/** @typedef {{}} Scene_Editor_EffectInputs */
/** @typedef {{}} Scene_Editor_EmptyInputs */
/** @typedef {{}} Scene_Editor_GroupsInputs */
/** @typedef {{}} Scene_Editor_LightingInputs */
/** @typedef {{}} Scene_Editor_LiveInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Live_PowerInputs */
/** @typedef {{}} Scene_Editor_Motion_EnabledInputs */
/** @typedef {{}} Scene_Editor_MovementInputs */
/** @typedef {{}} Scene_Editor_Movement_AliveInputs */
/** @typedef {{}} Scene_Editor_Movement_FlowingInputs */
/** @typedef {{}} Scene_Editor_Movement_GentleInputs */
/** @typedef {{}} Scene_Editor_Movement_StillInputs */
/** @typedef {{}} Scene_Editor_Nesting_LimitInputs */
/** @typedef {{}} Scene_Editor_OffInputs */
/** @typedef {{}} Scene_Editor_Output_OverloadedInputs */
/** @typedef {{ duration: NonNullable<unknown> }} Scene_Editor_Output_Too_FastInputs */
/** @typedef {{}} Scene_Editor_PaceInputs */
/** @typedef {{}} Scene_Editor_PowerInputs */
/** @typedef {{}} Scene_Editor_RemoveInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Remove_ItemInputs */
/** @typedef {{}} Scene_Editor_Remove_SourceInputs */
/** @typedef {{}} Scene_Editor_RoomsInputs */
/** @typedef {{}} Scene_Editor_SelectorInputs */
/** @typedef {{}} Scene_Editor_Selector_NameInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scene_Editor_Set_PowerInputs */
/** @typedef {{}} Scene_Editor_ShuffleInputs */
/** @typedef {{}} Scene_Editor_SimpleInputs */
/** @typedef {{}} Scene_Editor_StateInputs */
/** @typedef {{}} Scene_Editor_Supporting_DevicesInputs */
/** @typedef {{}} Scene_Editor_TargetsInputs */
/** @typedef {{}} Scene_Error_SaveInputs */
/** @typedef {{}} Scene_FallbackInputs */
/** @typedef {{}} Scene_GenericInputs */
/** @typedef {{}} Scene_IncompleteInputs */
/** @typedef {{}} Scene_LoadingInputs */
/** @typedef {{}} Scene_Name_AriaInputs */
/** @typedef {{}} Scene_Not_FoundInputs */
/** @typedef {{}} Scenes_Add_TargetInputs */
/** @typedef {{}} Scenes_Add_TargetsInputs */
/** @typedef {{}} Scenes_Add_Targets_DescriptionInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scenes_Add_Targets_ToInputs */
/** @typedef {{}} Scenes_ApplyInputs */
/** @typedef {{}} Scenes_Column_BreakdownInputs */
/** @typedef {{}} Scenes_Column_Created_ByInputs */
/** @typedef {{}} Scenes_Column_NameInputs */
/** @typedef {{}} Scenes_Column_RoomsInputs */
/** @typedef {{}} Scenes_Column_TargetsInputs */
/** @typedef {{}} Scenes_CreateInputs */
/** @typedef {{}} Scenes_Create_FirstInputs */
/** @typedef {{}} Scenes_Create_ShortInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scenes_Delete_DescriptionInputs */
/** @typedef {{}} Scenes_Delete_Many_DescriptionInputs */
/** @typedef {{ count: NonNullable<unknown> }} Scenes_Delete_Many_TitleInputs */
/** @typedef {{}} Scenes_Delete_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Scenes_Device_CountInputs */
/** @typedef {{}} Scenes_DevicesInputs */
/** @typedef {{}} Scenes_EditInputs */
/** @typedef {{}} Scenes_EmptyInputs */
/** @typedef {{}} Scenes_Error_ApplyInputs */
/** @typedef {{}} Scenes_Error_DeleteInputs */
/** @typedef {{}} Scenes_Error_Delete_ManyInputs */
/** @typedef {{}} Scenes_Error_IconInputs */
/** @typedef {{}} Scenes_Error_RenameInputs */
/** @typedef {{}} Scenes_Error_StopInputs */
/** @typedef {{}} Scenes_Error_UpdateInputs */
/** @typedef {{}} Scenes_Filter_DeviceInputs */
/** @typedef {{}} Scenes_Filter_EmptyInputs */
/** @typedef {{}} Scenes_Filter_RoomInputs */
/** @typedef {{}} Scenes_Filter_TargetInputs */
/** @typedef {{}} Scenes_GroupsInputs */
/** @typedef {{}} Scenes_LoadingInputs */
/** @typedef {{ count: NonNullable<unknown> }} Scenes_Member_CountInputs */
/** @typedef {{}} Scenes_No_MatchInputs */
/** @typedef {{}} Scenes_No_TargetsInputs */
/** @typedef {{}} Scenes_RoomsInputs */
/** @typedef {{}} Scenes_SearchInputs */
/** @typedef {{ name: NonNullable<unknown> }} Scenes_SelectInputs */
/** @typedef {{}} Scenes_StopInputs */
/** @typedef {{ count: NonNullable<unknown> }} Scenes_Target_CountInputs */
/** @typedef {{}} Scenes_TitleInputs */
/** @typedef {{}} Sensor_ContactInputs */
/** @typedef {{}} Sensor_DetailsInputs */
/** @typedef {{}} Sensor_Device_PostureInputs */
/** @typedef {{}} Sensor_DoorInputs */
/** @typedef {{}} Sensor_HumidityInputs */
/** @typedef {{}} Sensor_IlluminanceInputs */
/** @typedef {{}} Sensor_MotionInputs */
/** @typedef {{}} Sensor_No_ReadingsInputs */
/** @typedef {{}} Sensor_OrientationInputs */
/** @typedef {{}} Sensor_PresenceInputs */
/** @typedef {{}} Sensor_PressureInputs */
/** @typedef {{}} Sensor_TemperatureInputs */
/** @typedef {{}} Sensor_WindowInputs */
/** @typedef {{}} Settings_HistoryInputs */
/** @typedef {{}} Settings_InternalsInputs */
/** @typedef {{}} Settings_Log_DebugInputs */
/** @typedef {{}} Settings_Log_ErrorInputs */
/** @typedef {{}} Settings_Log_InfoInputs */
/** @typedef {{}} Settings_Log_LevelInputs */
/** @typedef {{}} Settings_Log_WarnInputs */
/** @typedef {{}} Settings_Retention_AriaInputs */
/** @typedef {{}} Settings_Retention_DaysInputs */
/** @typedef {{}} Settings_Retention_HelpInputs */
/** @typedef {{}} Settings_Retention_InvalidInputs */
/** @typedef {{}} Settings_Save_FailedInputs */
/** @typedef {{}} Settings_Time_ZoneInputs */
/** @typedef {{ zone: NonNullable<unknown> }} Settings_Time_Zone_BrowserInputs */
/** @typedef {{}} Settings_Time_Zone_HelpInputs */
/** @typedef {{}} Settings_Time_Zone_SearchInputs */
/** @typedef {{}} Settings_Time_Zone_ServerInputs */
/** @typedef {{}} Shared_ActionsInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Add_ItemsInputs */
/** @typedef {{}} Shared_Batch_ActionsInputs */
/** @typedef {{}} Shared_Choose_IconInputs */
/** @typedef {{}} Shared_Clear_SelectionInputs */
/** @typedef {{}} Shared_ColumnsInputs */
/** @typedef {{}} Shared_Columns_RestoreInputs */
/** @typedef {{}} Shared_Columns_ShowInputs */
/** @typedef {{}} Shared_Date_EndInputs */
/** @typedef {{}} Shared_Date_FromInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Date_Last_DaysInputs */
/** @typedef {{}} Shared_Date_Last_HourInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Date_Last_HoursInputs */
/** @typedef {{}} Shared_Date_Last_YearInputs */
/** @typedef {{}} Shared_Date_Pick_RangeInputs */
/** @typedef {{}} Shared_Date_RangeInputs */
/** @typedef {{}} Shared_Date_StartInputs */
/** @typedef {{}} Shared_Date_ToInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Device_CountInputs */
/** @typedef {{}} Shared_FiltersInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Group_CountInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Member_CountInputs */
/** @typedef {{}} Shared_Multi_RoomInputs */
/** @typedef {{}} Shared_Next_MonthInputs */
/** @typedef {{}} Shared_No_MatchesInputs */
/** @typedef {{}} Shared_No_ResultsInputs */
/** @typedef {{}} Shared_No_Results_FoundInputs */
/** @typedef {{}} Shared_No_TargetsInputs */
/** @typedef {{}} Shared_Number_DecreaseInputs */
/** @typedef {{}} Shared_Number_IncreaseInputs */
/** @typedef {{}} Shared_Pick_ItemInputs */
/** @typedef {{}} Shared_Previous_MonthInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Room_CountInputs */
/** @typedef {{}} Shared_Select_AllInputs */
/** @typedef {{}} Shared_Select_All_RowsInputs */
/** @typedef {{ name: NonNullable<unknown> }} Shared_Select_ItemInputs */
/** @typedef {{}} Shared_Select_RowInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Selected_CountInputs */
/** @typedef {{ count: NonNullable<unknown> }} Shared_Selector_CountInputs */
/** @typedef {{ name: NonNullable<unknown> }} Shared_Show_MembersInputs */
/** @typedef {{}} Shared_SidebarInputs */
/** @typedef {{}} Shared_Sidebar_DescriptionInputs */
/** @typedef {{}} Shared_Sidebar_ToggleInputs */
/** @typedef {{}} Shared_Unsaved_DescriptionInputs */
/** @typedef {{}} Shared_Unsaved_LeaveInputs */
/** @typedef {{}} Shared_Unsaved_StayInputs */
/** @typedef {{}} Shared_Unsaved_TitleInputs */
/** @typedef {{}} Shared_View_CardsInputs */
/** @typedef {{}} Shared_View_Cards_AriaInputs */
/** @typedef {{}} Shared_View_TableInputs */
/** @typedef {{}} Shared_View_Table_AriaInputs */
/** @typedef {{}} Standard_Room_ApartmentInputs */
/** @typedef {{}} Standard_Room_AtticInputs */
/** @typedef {{}} Standard_Room_BackyardInputs */
/** @typedef {{}} Standard_Room_BalconyInputs */
/** @typedef {{}} Standard_Room_BasementInputs */
/** @typedef {{}} Standard_Room_BathroomInputs */
/** @typedef {{}} Standard_Room_BedroomInputs */
/** @typedef {{}} Standard_Room_Boiler_RoomInputs */
/** @typedef {{}} Standard_Room_CellarInputs */
/** @typedef {{}} Standard_Room_Childrens_RoomInputs */
/** @typedef {{}} Standard_Room_ClosetInputs */
/** @typedef {{}} Standard_Room_ConservatoryInputs */
/** @typedef {{}} Standard_Room_CourtyardInputs */
/** @typedef {{}} Standard_Room_DeckInputs */
/** @typedef {{}} Standard_Room_Dining_RoomInputs */
/** @typedef {{}} Standard_Room_Dressing_RoomInputs */
/** @typedef {{}} Standard_Room_DrivewayInputs */
/** @typedef {{}} Standard_Room_EntrywayInputs */
/** @typedef {{}} Standard_Room_Front_YardInputs */
/** @typedef {{}} Standard_Room_Game_RoomInputs */
/** @typedef {{}} Standard_Room_GarageInputs */
/** @typedef {{}} Standard_Room_GardenInputs */
/** @typedef {{}} Standard_Room_GreenhouseInputs */
/** @typedef {{}} Standard_Room_Guest_BathroomInputs */
/** @typedef {{}} Standard_Room_Guest_BedroomInputs */
/** @typedef {{}} Standard_Room_Guest_RoomInputs */
/** @typedef {{}} Standard_Room_GymInputs */
/** @typedef {{}} Standard_Room_HallwayInputs */
/** @typedef {{}} Standard_Room_Home_OfficeInputs */
/** @typedef {{}} Standard_Room_Home_TheaterInputs */
/** @typedef {{}} Standard_Room_KitchenInputs */
/** @typedef {{}} Standard_Room_KitchenetteInputs */
/** @typedef {{}} Standard_Room_LandingInputs */
/** @typedef {{}} Standard_Room_Laundry_RoomInputs */
/** @typedef {{}} Standard_Room_LibraryInputs */
/** @typedef {{}} Standard_Room_Living_RoomInputs */
/** @typedef {{}} Standard_Room_LobbyInputs */
/** @typedef {{}} Standard_Room_Master_BathroomInputs */
/** @typedef {{}} Standard_Room_Master_BedroomInputs */
/** @typedef {{}} Standard_Room_Media_RoomInputs */
/** @typedef {{}} Standard_Room_MudroomInputs */
/** @typedef {{}} Standard_Room_Music_RoomInputs */
/** @typedef {{}} Standard_Room_NurseryInputs */
/** @typedef {{}} Standard_Room_OfficeInputs */
/** @typedef {{}} Standard_Room_PantryInputs */
/** @typedef {{}} Standard_Room_ParkingInputs */
/** @typedef {{}} Standard_Room_PatioInputs */
/** @typedef {{}} Standard_Room_PlayroomInputs */
/** @typedef {{}} Standard_Room_PoolInputs */
/** @typedef {{}} Standard_Room_PorchInputs */
/** @typedef {{}} Standard_Room_Powder_RoomInputs */
/** @typedef {{}} Standard_Room_ReceptionInputs */
/** @typedef {{}} Standard_Room_RoofInputs */
/** @typedef {{}} Standard_Room_SaunaInputs */
/** @typedef {{}} Standard_Room_Server_RoomInputs */
/** @typedef {{}} Standard_Room_ShedInputs */
/** @typedef {{}} Standard_Room_Shower_RoomInputs */
/** @typedef {{}} Standard_Room_SpaInputs */
/** @typedef {{}} Standard_Room_StaircaseInputs */
/** @typedef {{}} Standard_Room_Storage_RoomInputs */
/** @typedef {{}} Standard_Room_StudioInputs */
/** @typedef {{}} Standard_Room_StudyInputs */
/** @typedef {{}} Standard_Room_SunroomInputs */
/** @typedef {{}} Standard_Room_TerraceInputs */
/** @typedef {{}} Standard_Room_ToiletInputs */
/** @typedef {{}} Standard_Room_Utility_RoomInputs */
/** @typedef {{}} Standard_Room_Waiting_RoomInputs */
/** @typedef {{}} Standard_Room_Walk_In_ClosetInputs */
/** @typedef {{}} Standard_Room_WardrobeInputs */
/** @typedef {{}} Standard_Room_WorkshopInputs */
/** @typedef {{}} State_AbsentInputs */
/** @typedef {{}} State_ActiveInputs */
/** @typedef {{}} State_AvailableInputs */
/** @typedef {{ percent: NonNullable<unknown> }} State_BatteryInputs */
/** @typedef {{}} State_ClearInputs */
/** @typedef {{ temperature: NonNullable<unknown> }} State_Climate_TargetInputs */
/** @typedef {{}} State_ClosedInputs */
/** @typedef {{}} State_InactiveInputs */
/** @typedef {{ percent: NonNullable<unknown> }} State_Light_On_BrightnessInputs */
/** @typedef {{}} State_Motion_DetectedInputs */
/** @typedef {{}} State_No_DataInputs */
/** @typedef {{}} State_No_MotionInputs */
/** @typedef {{}} State_OccupiedInputs */
/** @typedef {{}} State_OffInputs */
/** @typedef {{}} State_OnInputs */
/** @typedef {{}} State_OpenInputs */
/** @typedef {{ state: NonNullable<unknown>, power: NonNullable<unknown> }} State_Plug_PowerInputs */
/** @typedef {{}} State_PresentInputs */
/** @typedef {{}} State_UnavailableInputs */
/** @typedef {{}} State_UnknownInputs */
/** @typedef {{}} Static_App_DescriptionInputs */
/** @typedef {{}} Target_Cap_DimmingInputs */
/** @typedef {{}} Target_Cap_Full_ColorInputs */
/** @typedef {{}} Target_Cap_SwitchableInputs */
/** @typedef {{}} Target_Cap_Tunable_WhiteInputs */
/** @typedef {{}} Target_Connector_AndInputs */
/** @typedef {{}} Target_Connector_OrInputs */
/** @typedef {{ count: NonNullable<unknown> }} Target_Device_CountInputs */
/** @typedef {{}} Target_Done_RuleInputs */
/** @typedef {{}} Target_No_MatchesInputs */
/** @typedef {{}} Target_Op_ExcludesInputs */
/** @typedef {{}} Target_Op_IncludesInputs */
/** @typedef {{}} Target_Op_Includes_AnyInputs */
/** @typedef {{}} Target_Op_Includes_NoneInputs */
/** @typedef {{}} Target_Op_IsInputs */
/** @typedef {{}} Target_Op_Is_NotInputs */
/** @typedef {{}} Target_Op_Is_Not_One_OfInputs */
/** @typedef {{}} Target_Op_Is_One_OfInputs */
/** @typedef {{}} Target_Placeholder_Add_RuleInputs */
/** @typedef {{}} Target_Placeholder_ConnectorInputs */
/** @typedef {{}} Target_Placeholder_FieldInputs */
/** @typedef {{}} Target_Placeholder_IncludesInputs */
/** @typedef {{}} Target_Placeholder_OperatorInputs */
/** @typedef {{}} Target_Placeholder_ValueInputs */
/** @typedef {{}} Target_Remove_RuleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Target_RemovedInputs */
/** @typedef {{}} Target_Subject_DeviceInputs */
/** @typedef {{}} Target_Subject_Device_RoleInputs */
/** @typedef {{}} Target_Subject_Device_TypeInputs */
/** @typedef {{}} Target_Subject_GroupInputs */
/** @typedef {{}} Target_Subject_ReportedInputs */
/** @typedef {{}} Target_Subject_RoomInputs */
/** @typedef {{}} Target_Subject_WritableInputs */
/** @typedef {{}} Target_Type_FilterInputs */
/** @typedef {{}} Temperature_Picker_AriaInputs */
/** @typedef {{ count: NonNullable<unknown> }} Time_Hours_AgoInputs */
/** @typedef {{}} Time_Just_NowInputs */
/** @typedef {{ count: NonNullable<unknown> }} Time_Minutes_AgoInputs */
/** @typedef {{}} Translation_CardInputs */
/** @typedef {{}} Translation_Default_AboutInputs */
/** @typedef {{}} Translation_Default_HelpInputs */
/** @typedef {{}} Translation_Default_LanguageInputs */
/** @typedef {{}} Translation_NamesInputs */
/** @typedef {{}} Translation_Source_LanguageInputs */
/** @typedef {{}} Translation_Standard_RoomsInputs */
/** @typedef {{}} Translation_Standard_Rooms_AboutInputs */
/** @typedef {{}} Translation_Standard_Rooms_HelpInputs */
/** @typedef {{}} Tuya_Access_IdInputs */
/** @typedef {{}} Tuya_Access_SecretInputs */
/** @typedef {{}} Tuya_Cloud_ServicesInputs */
/** @typedef {{}} Tuya_Cloud_Step_AccountInputs */
/** @typedef {{}} Tuya_Cloud_Step_AppInputs */
/** @typedef {{}} Tuya_Cloud_Step_KeysInputs */
/** @typedef {{}} Tuya_Cloud_Step_ManagedInputs */
/** @typedef {{}} Tuya_Cloud_Step_ProjectInputs */
/** @typedef {{}} Tuya_Local_ControlInputs */
/** @typedef {{}} Tuya_RegionInputs */
/** @typedef {{}} Tuya_Region_CnInputs */
/** @typedef {{}} Tuya_Region_EuInputs */
/** @typedef {{}} Tuya_Region_InInputs */
/** @typedef {{}} Tuya_Region_UsInputs */
/** @typedef {{}} Tuya_Save_FailedInputs */
/** @typedef {{}} Tuya_Secret_KeepInputs */
/** @typedef {{}} Tuya_Select_RegionInputs */
/** @typedef {{}} Users_Cannot_Delete_SelfInputs */
/** @typedef {{}} Users_Column_ExpiresInputs */
/** @typedef {{}} Users_Column_NameInputs */
/** @typedef {{}} Users_Column_TypeInputs */
/** @typedef {{}} Users_Column_UsernameInputs */
/** @typedef {{}} Users_CreateInputs */
/** @typedef {{}} Users_Create_DescriptionInputs */
/** @typedef {{}} Users_Create_FailedInputs */
/** @typedef {{}} Users_Create_ShortInputs */
/** @typedef {{}} Users_CreatingInputs */
/** @typedef {{ name: NonNullable<unknown> }} Users_Delete_DescriptionInputs */
/** @typedef {{}} Users_Delete_FailedInputs */
/** @typedef {{}} Users_Delete_Many_DescriptionInputs */
/** @typedef {{}} Users_Delete_Many_FailedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Users_Delete_Many_TitleInputs */
/** @typedef {{}} Users_Delete_TitleInputs */
/** @typedef {{ name: NonNullable<unknown> }} Users_DeletedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Users_Deleted_CountInputs */
/** @typedef {{}} Users_DeletingInputs */
/** @typedef {{}} Users_Display_NameInputs */
/** @typedef {{}} Users_Loading_AccountsInputs */
/** @typedef {{}} Users_New_PasswordInputs */
/** @typedef {{}} Users_No_Account_MatchInputs */
/** @typedef {{ name: NonNullable<unknown> }} Users_Password_ResetInputs */
/** @typedef {{ name: NonNullable<unknown> }} Users_Reset_DescriptionInputs */
/** @typedef {{}} Users_Reset_FailedInputs */
/** @typedef {{}} Users_Reset_PasswordInputs */
/** @typedef {{}} Users_SavingInputs */
/** @typedef {{}} Users_Search_AccountsInputs */
/** @typedef {{}} Users_TypeInputs */
/** @typedef {{}} Value_AbnormalInputs */
/** @typedef {{}} Value_AutoInputs */
/** @typedef {{}} Value_BackInputs */
/** @typedef {{}} Value_BothInputs */
/** @typedef {{}} Value_CoolInputs */
/** @typedef {{}} Value_DownInputs */
/** @typedef {{}} Value_DryInputs */
/** @typedef {{}} Value_FalseInputs */
/** @typedef {{}} Value_FanInputs */
/** @typedef {{}} Value_Fan_OnlyInputs */
/** @typedef {{}} Value_FrontInputs */
/** @typedef {{}} Value_HeatInputs */
/** @typedef {{}} Value_HighInputs */
/** @typedef {{}} Value_LeftInputs */
/** @typedef {{}} Value_LowInputs */
/** @typedef {{}} Value_MidInputs */
/** @typedef {{}} Value_NormalInputs */
/** @typedef {{}} Value_RightInputs */
/** @typedef {{}} Value_TiltInputs */
/** @typedef {{}} Value_TrueInputs */
/** @typedef {{}} Value_UpInputs */
/** @typedef {{}} Vibe_Build_FailedInputs */
/** @typedef {{}} Vibe_BuildingInputs */
/** @typedef {{}} Vibe_Category_AtmosphereInputs */
/** @typedef {{}} Vibe_Category_NatureInputs */
/** @typedef {{ id: NonNullable<unknown> }} Vibe_Category_UnknownInputs */
/** @typedef {{}} Vibe_Category_WhitesInputs */
/** @typedef {{}} Vibe_Choices_FailedInputs */
/** @typedef {{ round: NonNullable<unknown> }} Vibe_Choices_RoundInputs */
/** @typedef {{}} Vibe_Choose_ClosestInputs */
/** @typedef {{}} Vibe_Choose_PhotoInputs */
/** @typedef {{}} Vibe_ColorsInputs */
/** @typedef {{}} Vibe_Domain_Full_ColorInputs */
/** @typedef {{}} Vibe_Domain_White_AmbienceInputs */
/** @typedef {{}} Vibe_GalleryInputs */
/** @typedef {{}} Vibe_Guide_AmberInputs */
/** @typedef {{}} Vibe_Guide_BalancedInputs */
/** @typedef {{}} Vibe_Guide_BrighterInputs */
/** @typedef {{}} Vibe_Guide_CandlelightInputs */
/** @typedef {{}} Vibe_Guide_CoolInputs */
/** @typedef {{}} Vibe_Guide_CoolerInputs */
/** @typedef {{}} Vibe_Guide_DaylightInputs */
/** @typedef {{}} Vibe_Guide_EmberInputs */
/** @typedef {{}} Vibe_Guide_GoldInputs */
/** @typedef {{}} Vibe_Guide_IndigoInputs */
/** @typedef {{}} Vibe_Guide_LagoonInputs */
/** @typedef {{}} Vibe_Guide_LeafInputs */
/** @typedef {{}} Vibe_Guide_MeadowInputs */
/** @typedef {{}} Vibe_Guide_MintInputs */
/** @typedef {{}} Vibe_Guide_NeutralInputs */
/** @typedef {{}} Vibe_Guide_OrchidInputs */
/** @typedef {{}} Vibe_Guide_RoseInputs */
/** @typedef {{}} Vibe_Guide_SkyInputs */
/** @typedef {{}} Vibe_Guide_SofterInputs */
/** @typedef {{ id: NonNullable<unknown> }} Vibe_Guide_UnknownInputs */
/** @typedef {{}} Vibe_Guide_VioletInputs */
/** @typedef {{}} Vibe_Guide_WarmInputs */
/** @typedef {{}} Vibe_Guide_WarmerInputs */
/** @typedef {{}} Vibe_GuidedInputs */
/** @typedef {{}} Vibe_Load_FailedInputs */
/** @typedef {{}} Vibe_Loading_ChoicesInputs */
/** @typedef {{}} Vibe_PhotoInputs */
/** @typedef {{}} Vibe_Photo_FailedInputs */
/** @typedef {{}} Vibe_Preset_Aurora_HazeInputs */
/** @typedef {{}} Vibe_Preset_CandlelightInputs */
/** @typedef {{}} Vibe_Preset_Cool_MorningInputs */
/** @typedef {{}} Vibe_Preset_Ember_HearthInputs */
/** @typedef {{}} Vibe_Preset_Forest_CanopyInputs */
/** @typedef {{}} Vibe_Preset_Neutral_FocusInputs */
/** @typedef {{}} Vibe_Preset_Night_SkyInputs */
/** @typedef {{}} Vibe_Preset_Ocean_DriftInputs */
/** @typedef {{}} Vibe_Preset_Sunset_GlowInputs */
/** @typedef {{ id: NonNullable<unknown> }} Vibe_Preset_UnknownInputs */
/** @typedef {{}} Vibe_Preset_Warm_EveningInputs */
/** @typedef {{}} Vibe_Preview_Aria_EmptyInputs */
/** @typedef {{ count: NonNullable<unknown> }} Vibe_Preview_Aria_SwatchesInputs */
/** @typedef {{}} Vibe_Replace_PhotoInputs */
/** @typedef {{}} Vibe_Source_Gallery_DetailInputs */
/** @typedef {{}} Vibe_Source_Guided_DetailInputs */
/** @typedef {{}} Vibe_Source_IndividualInputs */
/** @typedef {{}} Vibe_Source_Individual_DetailInputs */
/** @typedef {{}} Vibe_Source_Photo_DetailInputs */
/** @typedef {{}} Vibe_UseInputs */
/** @typedef {{}} Vibe_WhitesInputs */
/** @typedef {{}} Webhooks_Accept_RequestsInputs */
/** @typedef {{ count: NonNullable<unknown> }} Webhooks_Automation_CountInputs */
/** @typedef {{}} Webhooks_Body_CopiedInputs */
/** @typedef {{}} Webhooks_Body_UnavailableInputs */
/** @typedef {{}} Webhooks_Column_AutomationsInputs */
/** @typedef {{}} Webhooks_Column_Created_ByInputs */
/** @typedef {{}} Webhooks_Column_Last_RequestInputs */
/** @typedef {{}} Webhooks_Column_NameInputs */
/** @typedef {{}} Webhooks_ContentInputs */
/** @typedef {{}} Webhooks_Copy_BodyInputs */
/** @typedef {{}} Webhooks_Copy_UrlInputs */
/** @typedef {{}} Webhooks_CreateInputs */
/** @typedef {{}} Webhooks_Create_DescriptionInputs */
/** @typedef {{}} Webhooks_Create_FailedInputs */
/** @typedef {{}} Webhooks_Create_FirstInputs */
/** @typedef {{}} Webhooks_Create_ShortInputs */
/** @typedef {{}} Webhooks_CreatingInputs */
/** @typedef {{ name: NonNullable<unknown> }} Webhooks_Delete_DescriptionInputs */
/** @typedef {{}} Webhooks_Delete_FailedInputs */
/** @typedef {{}} Webhooks_Delete_Many_FailedInputs */
/** @typedef {{}} Webhooks_Delete_Many_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Webhooks_Delete_Many_With_HistoryInputs */
/** @typedef {{ name: NonNullable<unknown> }} Webhooks_Delete_NamedInputs */
/** @typedef {{}} Webhooks_Delete_TitleInputs */
/** @typedef {{}} Webhooks_Delete_Used_KeptInputs */
/** @typedef {{ name: NonNullable<unknown> }} Webhooks_Delete_With_HistoryInputs */
/** @typedef {{}} Webhooks_Detail_FallbackInputs */
/** @typedef {{ name: NonNullable<unknown> }} Webhooks_Disable_NamedInputs */
/** @typedef {{}} Webhooks_DisabledInputs */
/** @typedef {{}} Webhooks_DoneInputs */
/** @typedef {{}} Webhooks_DurationInputs */
/** @typedef {{ name: NonNullable<unknown> }} Webhooks_Edit_NamedInputs */
/** @typedef {{}} Webhooks_EmptyInputs */
/** @typedef {{ name: NonNullable<unknown> }} Webhooks_Enable_NamedInputs */
/** @typedef {{}} Webhooks_EnabledInputs */
/** @typedef {{}} Webhooks_Filter_StatusInputs */
/** @typedef {{}} Webhooks_Filter_UsageInputs */
/** @typedef {{}} Webhooks_HeadersInputs */
/** @typedef {{ count: NonNullable<unknown> }} Webhooks_Latest_CountInputs */
/** @typedef {{}} Webhooks_NameInputs */
/** @typedef {{}} Webhooks_No_AutomationsInputs */
/** @typedef {{}} Webhooks_No_Content_TypeInputs */
/** @typedef {{}} Webhooks_No_MatchInputs */
/** @typedef {{}} Webhooks_No_RequestsInputs */
/** @typedef {{}} Webhooks_Not_FoundInputs */
/** @typedef {{}} Webhooks_Outcome_AcceptedInputs */
/** @typedef {{}} Webhooks_Outcome_DisabledInputs */
/** @typedef {{}} Webhooks_Outcome_Invalid_JsonInputs */
/** @typedef {{}} Webhooks_Outcome_Rate_LimitedInputs */
/** @typedef {{}} Webhooks_Outcome_Too_LargeInputs */
/** @typedef {{ outcome: NonNullable<unknown> }} Webhooks_Outcome_UnknownInputs */
/** @typedef {{}} Webhooks_Query_KeysInputs */
/** @typedef {{}} Webhooks_ReceivedInputs */
/** @typedef {{}} Webhooks_Recent_RequestsInputs */
/** @typedef {{}} Webhooks_Request_BodyInputs */
/** @typedef {{}} Webhooks_Request_IdInputs */
/** @typedef {{}} Webhooks_RequestsInputs */
/** @typedef {{}} Webhooks_ResultInputs */
/** @typedef {{}} Webhooks_Rotate_DescriptionInputs */
/** @typedef {{}} Webhooks_Rotate_FailedInputs */
/** @typedef {{}} Webhooks_Rotate_ShortInputs */
/** @typedef {{}} Webhooks_Rotate_TitleInputs */
/** @typedef {{}} Webhooks_Rotate_UrlInputs */
/** @typedef {{}} Webhooks_Save_FailedInputs */
/** @typedef {{}} Webhooks_SearchInputs */
/** @typedef {{}} Webhooks_Search_AutomationsInputs */
/** @typedef {{}} Webhooks_SizeInputs */
/** @typedef {{}} Webhooks_Source_IpInputs */
/** @typedef {{}} Webhooks_TitleInputs */
/** @typedef {{}} Webhooks_UnusedInputs */
/** @typedef {{}} Webhooks_Update_FailedInputs */
/** @typedef {{}} Webhooks_Url_OnceInputs */
/** @typedef {{}} Webhooks_Url_TitleInputs */
/** @typedef {{}} Webhooks_UsedInputs */
/** @typedef {{}} Webhooks_Used_ByInputs */
/** @typedef {{}} Webhooks_Used_By_AutomationInputs */
/** @typedef {{}} Webhooks_User_AgentInputs */
/** @typedef {{}} Webhooks_Validation_NameInputs */
/** @typedef {{}} Webhooks_Validation_Request_CountInputs */
/** @typedef {{}} Webhooks_Validation_WindowInputs */
/** @typedef {{}} Webhooks_View_BodyInputs */
/** @typedef {{}} Webhooks_Window_MsInputs */
/** @typedef {{}} Zigbee_AdapterInputs */
/** @typedef {{}} Zigbee_Address_VendorInputs */
/** @typedef {{}} Zigbee_Battery_TypeInputs */
/** @typedef {{}} Zigbee_Broker_AddressInputs */
/** @typedef {{ address: NonNullable<unknown> }} Zigbee_Broker_IpInputs */
/** @typedef {{}} Zigbee_Broker_No_ResponseInputs */
/** @typedef {{}} Zigbee_Brokers_EmptyInputs */
/** @typedef {{}} Zigbee_Brokers_UnavailableInputs */
/** @typedef {{}} Zigbee_ChannelInputs */
/** @typedef {{}} Zigbee_Command_TrafficInputs */
/** @typedef {{}} Zigbee_Command_Traffic_AboutInputs */
/** @typedef {{}} Zigbee_Command_Traffic_HelpInputs */
/** @typedef {{}} Zigbee_CommitInputs */
/** @typedef {{}} Zigbee_Config_Save_FailedInputs */
/** @typedef {{}} Zigbee_Connect_Step_AvailabilityInputs */
/** @typedef {{}} Zigbee_Connect_Step_BrokerInputs */
/** @typedef {{}} Zigbee_Connect_Step_RegistryInputs */
/** @typedef {{}} Zigbee_Continuous_RateInputs */
/** @typedef {{}} Zigbee_Continuous_Rate_AboutInputs */
/** @typedef {{}} Zigbee_Continuous_Rate_HelpInputs */
/** @typedef {{}} Zigbee_ConvertersInputs */
/** @typedef {{}} Zigbee_CoordinatorInputs */
/** @typedef {{}} Zigbee_Date_CodeInputs */
/** @typedef {{}} Zigbee_DefinitionInputs */
/** @typedef {{}} Zigbee_DescriptionInputs */
/** @typedef {{}} Zigbee_DeviceInputs */
/** @typedef {{}} Zigbee_Extended_Pan_IdInputs */
/** @typedef {{}} Zigbee_Find_BrokersInputs */
/** @typedef {{}} Zigbee_FirmwareInputs */
/** @typedef {{}} Zigbee_Frontend_UrlInputs */
/** @typedef {{}} Zigbee_Frontend_Url_HelpInputs */
/** @typedef {{}} Zigbee_Frontend_Url_InvalidInputs */
/** @typedef {{}} Zigbee_Frontend_Url_RestrictedInputs */
/** @typedef {{}} Zigbee_Ieee_AddressInputs */
/** @typedef {{}} Zigbee_IntegrationInputs */
/** @typedef {{}} Zigbee_Interactive_RateInputs */
/** @typedef {{}} Zigbee_Interactive_Rate_AboutInputs */
/** @typedef {{}} Zigbee_Interactive_Rate_HelpInputs */
/** @typedef {{}} Zigbee_InterviewInputs */
/** @typedef {{ time: NonNullable<unknown> }} Zigbee_Last_ScannedInputs */
/** @typedef {{}} Zigbee_ManufacturerInputs */
/** @typedef {{}} Zigbee_ModelInputs */
/** @typedef {{}} Zigbee_Model_IdInputs */
/** @typedef {{}} Zigbee_Mqtt_TopicInputs */
/** @typedef {{}} Zigbee_NetworkInputs */
/** @typedef {{}} Zigbee_Network_AddressInputs */
/** @typedef {{}} Zigbee_Network_RoleInputs */
/** @typedef {{}} Zigbee_Never_ScannedInputs */
/** @typedef {{}} Zigbee_OptionalInputs */
/** @typedef {{ state: NonNullable<unknown>, progress: NonNullable<unknown> }} Zigbee_Ota_ProgressInputs */
/** @typedef {{ state: NonNullable<unknown>, version: NonNullable<unknown> }} Zigbee_Ota_VersionInputs */
/** @typedef {{ state: NonNullable<unknown>, version: NonNullable<unknown>, progress: NonNullable<unknown> }} Zigbee_Ota_Version_ProgressInputs */
/** @typedef {{}} Zigbee_Pan_IdInputs */
/** @typedef {{}} Zigbee_PasswordInputs */
/** @typedef {{}} Zigbee_Password_KeepInputs */
/** @typedef {{}} Zigbee_Plain_CredentialsInputs */
/** @typedef {{}} Zigbee_Power_SourceInputs */
/** @typedef {{}} Zigbee_Rate_Continuous_InvalidInputs */
/** @typedef {{}} Zigbee_Rate_Interactive_InvalidInputs */
/** @typedef {{}} Zigbee_Rate_Order_InvalidInputs */
/** @typedef {{}} Zigbee_Reconnect_HelpInputs */
/** @typedef {{}} Zigbee_Runs_Daily_AtInputs */
/** @typedef {{}} Zigbee_Scan_AgainInputs */
/** @typedef {{}} Zigbee_Scan_CompleteInputs */
/** @typedef {{}} Zigbee_Scan_HourInputs */
/** @typedef {{}} Zigbee_Scan_MinuteInputs */
/** @typedef {{}} Zigbee_Scan_NetworkInputs */
/** @typedef {{}} Zigbee_Scan_Start_FailedInputs */
/** @typedef {{ duration: NonNullable<unknown> }} Zigbee_ScanningInputs */
/** @typedef {{}} Zigbee_Scheduled_ScanInputs */
/** @typedef {{}} Zigbee_SearchingInputs */
/** @typedef {{}} Zigbee_Secure_CredentialsInputs */
/** @typedef {{}} Zigbee_Software_BuildInputs */
/** @typedef {{}} Zigbee_SupportInputs */
/** @typedef {{}} Zigbee_TopologyInputs */
/** @typedef {{}} Zigbee_Topology_AboutInputs */
/** @typedef {{}} Zigbee_Topology_HelpInputs */
/** @typedef {{}} Zigbee_TransportInputs */
/** @typedef {{}} Zigbee_Transport_TcpInputs */
/** @typedef {{}} Zigbee_Transport_TlsInputs */
/** @typedef {{}} Zigbee_Transport_WsInputs */
/** @typedef {{}} Zigbee_Transport_WssInputs */
/** @typedef {{}} Zigbee_Unknown_VersionInputs */
/** @typedef {{}} Zigbee_UsernameInputs */
/** @typedef {{}} Zigbee_VendorInputs */
import * as registry from "../registry.js"


export const activity_advanced = /** @type {(inputs: Activity_AdvancedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расширенный`)
};

export const activity_automation_fired = /** @type {(inputs: Activity_Automation_FiredInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Автоматизация сработала: ${i?.name}`)
};

export const activity_automation_fired_generic = /** @type {(inputs: Activity_Automation_Fired_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизация сработала`)
};

export const activity_command_confirmed = /** @type {(inputs: Activity_Command_ConfirmedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: команда подтверждена`)
};

export const activity_command_failed = /** @type {(inputs: Activity_Command_FailedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: команда не выполнена`)
};

export const activity_command_sent = /** @type {(inputs: Activity_Command_SentInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Команда отправлена устройству ${i?.name}`)
};

export const activity_device_action = /** @type {(inputs: Activity_Device_ActionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: ${i?.action}`)
};

export const activity_device_action_generic = /** @type {(inputs: Activity_Device_Action_GenericInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: действие`)
};

export const activity_device_added = /** @type {(inputs: Activity_Device_AddedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Обнаружено новое устройство: ${i?.name}`)
};

export const activity_device_added_generic = /** @type {(inputs: Activity_Device_Added_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обнаружено новое устройство`)
};

export const activity_device_offline = /** @type {(inputs: Activity_Device_OfflineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: не в сети`)
};

export const activity_device_online = /** @type {(inputs: Activity_Device_OnlineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: в сети`)
};

export const activity_device_removed = /** @type {(inputs: Activity_Device_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Устройство удалено: ${i?.name}`)
};

export const activity_device_removed_generic = /** @type {(inputs: Activity_Device_Removed_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство удалено`)
};

export const activity_device_state_changed = /** @type {(inputs: Activity_Device_State_ChangedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: состояние изменилось`)
};

export const activity_empty = /** @type {(inputs: Activity_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет активности`)
};

export const activity_event_automation_fired = /** @type {(inputs: Activity_Event_Automation_FiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизация сработала`)
};

export const activity_event_availability = /** @type {(inputs: Activity_Event_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доступность`)
};

export const activity_event_command_confirmed = /** @type {(inputs: Activity_Event_Command_ConfirmedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Команда подтверждена`)
};

export const activity_event_command_failed = /** @type {(inputs: Activity_Event_Command_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Команда не выполнена`)
};

export const activity_event_command_sent = /** @type {(inputs: Activity_Event_Command_SentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Команда отправлена`)
};

export const activity_event_device_action = /** @type {(inputs: Activity_Event_Device_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действие устройства`)
};

export const activity_event_device_added = /** @type {(inputs: Activity_Event_Device_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство добавлено`)
};

export const activity_event_device_removed = /** @type {(inputs: Activity_Event_Device_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство удалено`)
};

export const activity_event_node_activated = /** @type {(inputs: Activity_Event_Node_ActivatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Узел активирован`)
};

export const activity_event_scene_applied = /** @type {(inputs: Activity_Event_Scene_AppliedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена применена`)
};

export const activity_event_state_changed = /** @type {(inputs: Activity_Event_State_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние изменилось`)
};

export const activity_event_webhook_received = /** @type {(inputs: Activity_Event_Webhook_ReceivedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхук получен`)
};

export const activity_filter_capability = /** @type {(inputs: Activity_Filter_CapabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Возможность`)
};

export const activity_filter_device = /** @type {(inputs: Activity_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const activity_filter_room = /** @type {(inputs: Activity_Filter_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната`)
};

export const activity_filter_type = /** @type {(inputs: Activity_Filter_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип события`)
};

export const activity_generic_automation = /** @type {(inputs: Activity_Generic_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизация`)
};

export const activity_generic_device = /** @type {(inputs: Activity_Generic_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const activity_message = /** @type {(inputs: Activity_MessageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сообщение`)
};

export const activity_no_match = /** @type {(inputs: Activity_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет событий, соответствующих вашим фильтрам.`)
};

export const activity_node_activated = /** @type {(inputs: Activity_Node_ActivatedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: узел активирован`)
};

export const activity_node_deactivated = /** @type {(inputs: Activity_Node_DeactivatedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: узел деактивирован`)
};

export const activity_node_pending = /** @type {(inputs: Activity_Node_PendingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: ожидание длительности условия`)
};

export const activity_payload = /** @type {(inputs: Activity_PayloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Данные`)
};

export const activity_query_add = /** @type {(inputs: Activity_Query_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить условие`)
};

export const activity_query_agent = /** @type {(inputs: Activity_Query_AgentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive AI`)
};

export const activity_query_any = /** @type {(inputs: Activity_Query_AnyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Любое значение`)
};

export const activity_query_ask = /** @type {(inputs: Activity_Query_AskInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Спросить Hive`)
};

export const activity_query_ask_error = /** @type {(inputs: Activity_Query_Ask_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось составить запрос. Попробуйте другой вопрос.`)
};

export const activity_query_carried = /** @type {(inputs: Activity_Query_CarriedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уже активно в начале периода`)
};

export const activity_query_changed_to = /** @type {(inputs: Activity_Query_Changed_ToInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменилось на`)
};

export const activity_query_chat = /** @type {(inputs: Activity_Query_ChatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обсудить в чате`)
};

export const activity_query_choose = /** @type {(inputs: Activity_Query_ChooseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите источник`)
};

export const activity_query_comparison = /** @type {(inputs: Activity_Query_ComparisonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Условие`)
};

export const activity_query_device_search = /** @type {(inputs: Activity_Query_Device_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск по названию устройства…`)
};

export const activity_query_ended = /** @type {(inputs: Activity_Query_EndedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект завершён`)
};

export const activity_query_events = /** @type {(inputs: Activity_Query_EventsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} событие`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} события`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} событий`);
	return /** @type {LocalizedString} */ (`${i?.count} событий`)
	
};

export const activity_query_field = /** @type {(inputs: Activity_Query_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние или показание`)
};

export const activity_query_filters_clear = /** @type {(inputs: Activity_Query_Filters_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить фильтры`)
};

export const activity_query_gte = /** @type {(inputs: Activity_Query_GteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не менее`)
};

export const activity_query_higher = /** @type {(inputs: Activity_Query_HigherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выше`)
};

export const activity_query_is = /** @type {(inputs: Activity_Query_IsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Равно`)
};

export const activity_query_is_not = /** @type {(inputs: Activity_Query_Is_NotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не равно`)
};

export const activity_query_last_change = /** @type {(inputs: Activity_Query_Last_ChangeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последнее изменение «${i?.name}» на «${i?.value}» — ${i?.time}.`)
};

export const activity_query_last_off = /** @type {(inputs: Activity_Query_Last_OffInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последнее выключение «${i?.name}» — ${i?.time}.`)
};

export const activity_query_last_on = /** @type {(inputs: Activity_Query_Last_OnInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последнее включение «${i?.name}» — ${i?.time}.`)
};

export const activity_query_lower = /** @type {(inputs: Activity_Query_LowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ниже`)
};

export const activity_query_lte = /** @type {(inputs: Activity_Query_LteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не более`)
};

export const activity_query_none = /** @type {(inputs: Activity_Query_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`За этот период совпадений не зарегистрировано.`)
};

export const activity_query_none_partial = /** @type {(inputs: Activity_Query_None_PartialInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В доступной истории совпадений нет.`)
};

export const activity_query_ongoing = /** @type {(inputs: Activity_Query_OngoingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активно в конце периода`)
};

export const activity_query_open = /** @type {(inputs: Activity_Query_OpenInputs) => LocalizedString} */ (i) => {
	const transitionsPlural = registry.plural("ru", i?.transitions, {});return /** @type {LocalizedString} */ (`Время в открытом состоянии — ${i?.duration}. Подтверждённых открытий — ${i?.transitions}.`)
};

export const activity_query_periods = /** @type {(inputs: Activity_Query_PeriodsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Общее время — ${i?.duration} за ${i?.count} период.`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Общее время — ${i?.duration} за ${i?.count} периода.`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Общее время — ${i?.duration} за ${i?.count} периодов.`);
	return /** @type {LocalizedString} */ (`Общее время — ${i?.duration} за ${i?.count} периодов.`)
	
};

export const activity_query_readings = /** @type {(inputs: Activity_Query_ReadingsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} показание`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} показания`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} показаний`);
	return /** @type {LocalizedString} */ (`${i?.count} показаний`)
	
};

export const activity_query_started = /** @type {(inputs: Activity_Query_StartedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект запущен`)
};

export const activity_query_today = /** @type {(inputs: Activity_Query_TodayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сегодня`)
};

export const activity_query_week = /** @type {(inputs: Activity_Query_WeekInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прошлая неделя`)
};

export const activity_query_yesterday = /** @type {(inputs: Activity_Query_YesterdayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вчера`)
};

export const activity_scene_applied = /** @type {(inputs: Activity_Scene_AppliedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Применена сцена: ${i?.name}`)
};

export const activity_scene_applied_generic = /** @type {(inputs: Activity_Scene_Applied_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена применена`)
};

export const activity_search = /** @type {(inputs: Activity_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск событий…`)
};

export const activity_since_days = /** @type {(inputs: Activity_Since_DaysInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`За последние ${i?.count} день`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`За последние ${i?.count} дня`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`За последние ${i?.count} дней`);
	return /** @type {LocalizedString} */ (`За последние ${i?.count} дня`)
	
};

export const activity_since_hour = /** @type {(inputs: Activity_Since_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний час`)
};

export const activity_since_hours = /** @type {(inputs: Activity_Since_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`За последние ${i?.count} час`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`За последние ${i?.count} часа`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`За последние ${i?.count} часов`);
	return /** @type {LocalizedString} */ (`За последние ${i?.count} часа`)
	
};

export const activity_since_minutes = /** @type {(inputs: Activity_Since_MinutesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`За последние ${i?.count} минуту`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`За последние ${i?.count} минуты`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`За последние ${i?.count} минут`);
	return /** @type {LocalizedString} */ (`За последние ${i?.count} минуты`)
	
};

export const activity_time = /** @type {(inputs: Activity_TimeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Время`)
};

export const activity_type_action = /** @type {(inputs: Activity_Type_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действие`)
};

export const activity_type_added = /** @type {(inputs: Activity_Type_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавлен`)
};

export const activity_type_automation = /** @type {(inputs: Activity_Type_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизация`)
};

export const activity_type_availability = /** @type {(inputs: Activity_Type_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доступность`)
};

export const activity_type_command = /** @type {(inputs: Activity_Type_CommandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Команда`)
};

export const activity_type_node = /** @type {(inputs: Activity_Type_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Узел`)
};

export const activity_type_removed = /** @type {(inputs: Activity_Type_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалено`)
};

export const activity_type_scene = /** @type {(inputs: Activity_Type_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена`)
};

export const activity_type_state = /** @type {(inputs: Activity_Type_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

export const activity_type_webhook = /** @type {(inputs: Activity_Type_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхук`)
};

export const activity_unknown = /** @type {(inputs: Activity_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Событие активности`)
};

export const activity_webhook_received = /** @type {(inputs: Activity_Webhook_ReceivedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Вебхук получен: ${i?.name}`)
};

export const activity_webhook_received_generic = /** @type {(inputs: Activity_Webhook_Received_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхук получен`)
};

export const alarm_battery_low = /** @type {(inputs: Alarm_Battery_LowInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Заряд устройства «${i?.name}»: ${i?.value}%`)
};

export const alarm_broker_disconnected = /** @type {(inputs: Alarm_Broker_DisconnectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Брокер Zigbee2MQTT отключен.`)
};

export const alarm_cleaning_due = /** @type {(inputs: Alarm_Cleaning_DueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: ${i?.task}.`)
};

export const alarm_cleaning_soon = /** @type {(inputs: Alarm_Cleaning_SoonInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: скоро потребуется выполнить обслуживание — ${i?.task}.`)
};

export const alarm_device_unavailable = /** @type {(inputs: Alarm_Device_UnavailableInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Устройство «${i?.name}» давно не выходило на связь`)
};

export const alarm_disk_low = /** @type {(inputs: Alarm_Disk_LowInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Свободно ${i?.value}% диска — ниже порога ${i?.threshold}%`)
};

export const alarm_memory_high = /** @type {(inputs: Alarm_Memory_HighInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Использование кучи Go: ${i?.value} МиБ — выше порога ${i?.threshold} МиБ`)
};

export const alarm_multiple_raised = /** @type {(inputs: Alarm_Multiple_RaisedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Одновременно появилось несколько оповещений.`)
};

export const alarm_new_count = /** @type {(inputs: Alarm_New_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} новое оповещение`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} новых оповещения`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} новых оповещений`);
	return /** @type {LocalizedString} */ (`${i?.count} нового оповещения`)
	
};

export const alarm_toast_description = /** @type {(inputs: Alarm_Toast_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Оповещение: ${i?.id}`)
};

export const alarm_unknown_system = /** @type {(inputs: Alarm_Unknown_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Системное оповещение`)
};

export const alarms_column_count = /** @type {(inputs: Alarms_Column_CountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Количество`)
};

export const alarms_column_last_raised = /** @type {(inputs: Alarms_Column_Last_RaisedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последнее срабатывание`)
};

export const alarms_column_message = /** @type {(inputs: Alarms_Column_MessageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сообщение`)
};

export const alarms_delete_aria = /** @type {(inputs: Alarms_Delete_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить оповещение`)
};

export const alarms_delete_auto_description = /** @type {(inputs: Alarms_Delete_Auto_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обычно это оповещение закрывается после устранения причины. Удаление вручную может скрыть продолжающуюся проблему.`)
};

export const alarms_delete_description = /** @type {(inputs: Alarms_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить это оповещение?`)
};

export const alarms_delete_many_description = /** @type {(inputs: Alarms_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбранные оповещения будут удалены. Автоматические оповещения появятся снова, если их причины сохраняются.`)
};

export const alarms_delete_many_title = /** @type {(inputs: Alarms_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} оповещение?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} оповещения?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} оповещений?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} оповещения?`)
	
};

export const alarms_delete_title = /** @type {(inputs: Alarms_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить оповещение`)
};

export const alarms_empty = /** @type {(inputs: Alarms_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активных оповещений нет`)
};

export const alarms_filter_kind = /** @type {(inputs: Alarms_Filter_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const alarms_filter_severity = /** @type {(inputs: Alarms_Filter_SeverityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Важность`)
};

export const alarms_filter_since = /** @type {(inputs: Alarms_Filter_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`С тех пор`)
};

export const alarms_filter_source = /** @type {(inputs: Alarms_Filter_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источник`)
};

export const alarms_kind_auto = /** @type {(inputs: Alarms_Kind_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматически`)
};

export const alarms_kind_one_shot = /** @type {(inputs: Alarms_Kind_One_ShotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Однократно`)
};

export const alarms_no_match = /** @type {(inputs: Alarms_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет оповещений, соответствующих вашим фильтрам.`)
};

export const alarms_search = /** @type {(inputs: Alarms_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск оповещений…`)
};

export const alarms_select = /** @type {(inputs: Alarms_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать оповещение ${i?.id}`)
};

export const alarms_severity_aria = /** @type {(inputs: Alarms_Severity_AriaInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Важность: ${i?.severity}`)
};

export const alarms_severity_high = /** @type {(inputs: Alarms_Severity_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Высокая`)
};

export const alarms_severity_low = /** @type {(inputs: Alarms_Severity_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Низкая`)
};

export const alarms_severity_medium = /** @type {(inputs: Alarms_Severity_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Средняя`)
};

export const alarms_title = /** @type {(inputs: Alarms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оповещения`)
};

export const assistant_acknowledge = /** @type {(inputs: Assistant_AcknowledgeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Я понимаю последствия и хочу продолжить.`)
};

export const assistant_attach = /** @type {(inputs: Assistant_AttachInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прикрепить изображения`)
};

export const assistant_classifying = /** @type {(inputs: Assistant_ClassifyingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Анализирует ваш запрос`)
};

export const assistant_completed = /** @type {(inputs: Assistant_CompletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выполнено`)
};

export const assistant_configure = /** @type {(inputs: Assistant_ConfigureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настроить Claude`)
};

export const assistant_continue = /** @type {(inputs: Assistant_ContinueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжить`)
};

export const assistant_controls = /** @type {(inputs: Assistant_ControlsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Элементы управления чатом`)
};

export const assistant_delete = /** @type {(inputs: Assistant_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить чат`)
};

export const assistant_delete_description = /** @type {(inputs: Assistant_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Чат и его изображения будут удалены. Уже внесённые изменения в доме сохранятся.`)
};

export const assistant_description = /** @type {(inputs: Assistant_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управляйте домом в чате с Claude.`)
};

export const assistant_disabled = /** @type {(inputs: Assistant_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включите Claude в интеграциях, чтобы начать чат.`)
};

export const assistant_empty = /** @type {(inputs: Assistant_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Что должен сделать ваш дом?`)
};

export const assistant_error = /** @type {(inputs: Assistant_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось выполнить запрос. Попробуйте ещё раз.`)
};

export const assistant_executing = /** @type {(inputs: Assistant_ExecutingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применяет изменения`)
};

export const assistant_failed = /** @type {(inputs: Assistant_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибка`)
};

export const assistant_hint = /** @type {(inputs: Assistant_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройте автоматизацию, создайте сцену по фото или проверьте освещение.`)
};

export const assistant_history = /** @type {(inputs: Assistant_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ваши чаты`)
};

export const assistant_image_limit = /** @type {(inputs: Assistant_Image_LimitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`До 4 изображений в сообщении (JPEG, PNG или WebP)`)
};

export const assistant_image_size = /** @type {(inputs: Assistant_Image_SizeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите изображения размером не более 25 МБ.`)
};

export const assistant_interrupted = /** @type {(inputs: Assistant_InterruptedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прервано. Выполненные действия сохранены; отправьте сообщение для продолжения.`)
};

export const assistant_name_hint = /** @type {(inputs: Assistant_Name_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оставьте поле пустым, чтобы использовать автоматическое название.`)
};

export const assistant_new = /** @type {(inputs: Assistant_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новый чат`)
};

export const assistant_placeholder = /** @type {(inputs: Assistant_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Спросите Hive…`)
};

export const assistant_private_input = /** @type {(inputs: Assistant_Private_InputInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эти значения передаются прямо в Hive и недоступны Claude.`)
};

export const assistant_queued = /** @type {(inputs: Assistant_QueuedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В очереди`)
};

export const assistant_reading = /** @type {(inputs: Assistant_ReadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверяю…`)
};

export const assistant_reject = /** @type {(inputs: Assistant_RejectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отклонить`)
};

export const assistant_rejected = /** @type {(inputs: Assistant_RejectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отклонено`)
};

export const assistant_remove_image = /** @type {(inputs: Assistant_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить изображение`)
};

export const assistant_rename = /** @type {(inputs: Assistant_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переименовать чат`)
};

export const assistant_reply_failed = /** @type {(inputs: Assistant_Reply_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось получить ответ.`)
};

export const assistant_retrying = /** @type {(inputs: Assistant_RetryingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидает Claude`)
};

export const assistant_reveal = /** @type {(inputs: Assistant_RevealInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать приватный результат (доступен 10 минут)`)
};

export const assistant_send = /** @type {(inputs: Assistant_SendInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отправить сообщение`)
};

export const assistant_send_failed = /** @type {(inputs: Assistant_Send_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось отправить сообщение. Повторите попытку.`)
};

export const assistant_stale = /** @type {(inputs: Assistant_StaleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Затронутые объекты изменились. Подтверждение больше недействительно.`)
};

export const assistant_stop = /** @type {(inputs: Assistant_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановить`)
};

export const assistant_stopped = /** @type {(inputs: Assistant_StoppedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановлено`)
};

export const assistant_thinking = /** @type {(inputs: Assistant_ThinkingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обрабатывает ваш запрос`)
};

export const assistant_title = /** @type {(inputs: Assistant_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ассистент`)
};

export const assistant_upload_image = /** @type {(inputs: Assistant_Upload_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузить изображение`)
};

export const assistant_waiting = /** @type {(inputs: Assistant_WaitingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидает вашего решения`)
};

export const assistant_writing = /** @type {(inputs: Assistant_WritingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пишу…`)
};

export const audit_action = /** @type {(inputs: Audit_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действие`)
};

export const audit_action_noun_alarm = /** @type {(inputs: Audit_Action_Noun_AlarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`оповещение`)
};

export const audit_action_noun_alarms = /** @type {(inputs: Audit_Action_Noun_AlarmsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`оповещения`)
};

export const audit_action_noun_automation = /** @type {(inputs: Audit_Action_Noun_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`автоматизацию`)
};

export const audit_action_noun_automation_edge = /** @type {(inputs: Audit_Action_Noun_Automation_EdgeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`связь автоматизации`)
};

export const audit_action_noun_automation_node = /** @type {(inputs: Audit_Action_Noun_Automation_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`узел автоматизации`)
};

export const audit_action_noun_automations = /** @type {(inputs: Audit_Action_Noun_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`автоматизации`)
};

export const audit_action_noun_avatar = /** @type {(inputs: Audit_Action_Noun_AvatarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`аватар`)
};

export const audit_action_noun_claude_connection = /** @type {(inputs: Audit_Action_Noun_Claude_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`соединение Claude`)
};

export const audit_action_noun_claude_models = /** @type {(inputs: Audit_Action_Noun_Claude_ModelsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`модели Claude`)
};

export const audit_action_noun_claude_settings = /** @type {(inputs: Audit_Action_Noun_Claude_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки Claude`)
};

export const audit_action_noun_cleaning = /** @type {(inputs: Audit_Action_Noun_CleaningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`уборку`)
};

export const audit_action_noun_cleaning_plan = /** @type {(inputs: Audit_Action_Noun_Cleaning_PlanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`план уборки`)
};

export const audit_action_noun_device = /** @type {(inputs: Audit_Action_Noun_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`устройство`)
};

export const audit_action_noun_device_action = /** @type {(inputs: Audit_Action_Noun_Device_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`событие устройства`)
};

export const audit_action_noun_device_command = /** @type {(inputs: Audit_Action_Noun_Device_CommandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`команду устройства`)
};

export const audit_action_noun_device_settings = /** @type {(inputs: Audit_Action_Noun_Device_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки устройства`)
};

export const audit_action_noun_device_state = /** @type {(inputs: Audit_Action_Noun_Device_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`состояние устройства`)
};

export const audit_action_noun_devices = /** @type {(inputs: Audit_Action_Noun_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`устройства`)
};

export const audit_action_noun_dreame_connection = /** @type {(inputs: Audit_Action_Noun_Dreame_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`подключение к Dreame`)
};

export const audit_action_noun_dreame_diagnostics = /** @type {(inputs: Audit_Action_Noun_Dreame_DiagnosticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`диагностику Dreame`)
};

export const audit_action_noun_dreame_settings = /** @type {(inputs: Audit_Action_Noun_Dreame_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки Dreame`)
};

export const audit_action_noun_effect = /** @type {(inputs: Audit_Action_Noun_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`эффект`)
};

export const audit_action_noun_effect_clip = /** @type {(inputs: Audit_Action_Noun_Effect_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`клип эффекта`)
};

export const audit_action_noun_effect_track = /** @type {(inputs: Audit_Action_Noun_Effect_TrackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`дорожку эффекта`)
};

export const audit_action_noun_effects = /** @type {(inputs: Audit_Action_Noun_EffectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`эффекты`)
};

export const audit_action_noun_floorplan = /** @type {(inputs: Audit_Action_Noun_FloorplanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`план помещения`)
};

export const audit_action_noun_floorplan_door_binding = /** @type {(inputs: Audit_Action_Noun_Floorplan_Door_BindingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`привязку двери`)
};

export const audit_action_noun_floorplan_furniture = /** @type {(inputs: Audit_Action_Noun_Floorplan_FurnitureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`расположение мебели`)
};

export const audit_action_noun_floorplan_opening = /** @type {(inputs: Audit_Action_Noun_Floorplan_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`проём плана помещения`)
};

export const audit_action_noun_floorplan_placement = /** @type {(inputs: Audit_Action_Noun_Floorplan_PlacementInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`расположение устройства`)
};

export const audit_action_noun_floorplan_room = /** @type {(inputs: Audit_Action_Noun_Floorplan_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`комнату плана помещения`)
};

export const audit_action_noun_floorplan_vertex = /** @type {(inputs: Audit_Action_Noun_Floorplan_VertexInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`вершину плана помещения`)
};

export const audit_action_noun_floorplan_wall = /** @type {(inputs: Audit_Action_Noun_Floorplan_WallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`стену плана помещения`)
};

export const audit_action_noun_floorplans = /** @type {(inputs: Audit_Action_Noun_FloorplansInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`планы помещений`)
};

export const audit_action_noun_group = /** @type {(inputs: Audit_Action_Noun_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`группу`)
};

export const audit_action_noun_group_member = /** @type {(inputs: Audit_Action_Noun_Group_MemberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`участника группы`)
};

export const audit_action_noun_group_members = /** @type {(inputs: Audit_Action_Noun_Group_MembersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`участников группы`)
};

export const audit_action_noun_group_tag = /** @type {(inputs: Audit_Action_Noun_Group_TagInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`метку группы`)
};

export const audit_action_noun_groups = /** @type {(inputs: Audit_Action_Noun_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`группы`)
};

export const audit_action_noun_guest = /** @type {(inputs: Audit_Action_Noun_GuestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`гостя`)
};

export const audit_action_noun_guest_access = /** @type {(inputs: Audit_Action_Noun_Guest_AccessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`гостевой доступ`)
};

export const audit_action_noun_guest_language = /** @type {(inputs: Audit_Action_Noun_Guest_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`язык гостя`)
};

export const audit_action_noun_guest_sign_in = /** @type {(inputs: Audit_Action_Noun_Guest_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`гостевой вход`)
};

export const audit_action_noun_guests = /** @type {(inputs: Audit_Action_Noun_GuestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`гостей`)
};

export const audit_action_noun_integration = /** @type {(inputs: Audit_Action_Noun_IntegrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`интеграцию`)
};

export const audit_action_noun_integrations = /** @type {(inputs: Audit_Action_Noun_IntegrationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`интеграции`)
};

export const audit_action_noun_lifx_devices = /** @type {(inputs: Audit_Action_Noun_Lifx_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`лампы LIFX`)
};

export const audit_action_noun_lifx_settings = /** @type {(inputs: Audit_Action_Noun_Lifx_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки LIFX`)
};

export const audit_action_noun_lighting = /** @type {(inputs: Audit_Action_Noun_LightingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`освещение`)
};

export const audit_action_noun_maintenance_task = /** @type {(inputs: Audit_Action_Noun_Maintenance_TaskInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`задачу обслуживания`)
};

export const audit_action_noun_maintenance_tasks = /** @type {(inputs: Audit_Action_Noun_Maintenance_TasksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`задачи обслуживания`)
};

export const audit_action_noun_network_scan = /** @type {(inputs: Audit_Action_Noun_Network_ScanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`сканирование сети`)
};

export const audit_action_noun_operation = /** @type {(inputs: Audit_Action_Noun_OperationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`операцию`)
};

export const audit_action_noun_passkey = /** @type {(inputs: Audit_Action_Noun_PasskeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ключ доступа`)
};

export const audit_action_noun_passkey_sign_in = /** @type {(inputs: Audit_Action_Noun_Passkey_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`вход с ключом доступа`)
};

export const audit_action_noun_passkey_verification = /** @type {(inputs: Audit_Action_Noun_Passkey_VerificationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`проверку ключа доступа`)
};

export const audit_action_noun_password = /** @type {(inputs: Audit_Action_Noun_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`пароль`)
};

export const audit_action_noun_profile = /** @type {(inputs: Audit_Action_Noun_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`профиль`)
};

export const audit_action_noun_room = /** @type {(inputs: Audit_Action_Noun_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`комнату`)
};

export const audit_action_noun_room_member = /** @type {(inputs: Audit_Action_Noun_Room_MemberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`участника комнаты`)
};

export const audit_action_noun_room_members = /** @type {(inputs: Audit_Action_Noun_Room_MembersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`участников комнаты`)
};

export const audit_action_noun_rooms = /** @type {(inputs: Audit_Action_Noun_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`комнаты`)
};

export const audit_action_noun_scene = /** @type {(inputs: Audit_Action_Noun_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`сцену`)
};

export const audit_action_noun_scene_lighting = /** @type {(inputs: Audit_Action_Noun_Scene_LightingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`освещение сцены`)
};

export const audit_action_noun_scene_override = /** @type {(inputs: Audit_Action_Noun_Scene_OverrideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`переопределение сцены`)
};

export const audit_action_noun_scene_target = /** @type {(inputs: Audit_Action_Noun_Scene_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`цель сцены`)
};

export const audit_action_noun_scenes = /** @type {(inputs: Audit_Action_Noun_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`сцены`)
};

export const audit_action_noun_seen_devices = /** @type {(inputs: Audit_Action_Noun_Seen_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`устройства как просмотренные`)
};

export const audit_action_noun_sessions = /** @type {(inputs: Audit_Action_Noun_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`сеансы`)
};

export const audit_action_noun_setting = /** @type {(inputs: Audit_Action_Noun_SettingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройку`)
};

export const audit_action_noun_settings = /** @type {(inputs: Audit_Action_Noun_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки`)
};

export const audit_action_noun_sign_in = /** @type {(inputs: Audit_Action_Noun_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`вход`)
};

export const audit_action_noun_translation = /** @type {(inputs: Audit_Action_Noun_TranslationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`перевод`)
};

export const audit_action_noun_translations = /** @type {(inputs: Audit_Action_Noun_TranslationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`переводы`)
};

export const audit_action_noun_tuya_connection = /** @type {(inputs: Audit_Action_Noun_Tuya_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`соединение Tuya`)
};

export const audit_action_noun_tuya_devices = /** @type {(inputs: Audit_Action_Noun_Tuya_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`устройства Tuya`)
};

export const audit_action_noun_tuya_settings = /** @type {(inputs: Audit_Action_Noun_Tuya_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки Tuya`)
};

export const audit_action_noun_user = /** @type {(inputs: Audit_Action_Noun_UserInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`пользователя`)
};

export const audit_action_noun_users = /** @type {(inputs: Audit_Action_Noun_UsersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`пользователей`)
};

export const audit_action_noun_vacuum_alignment = /** @type {(inputs: Audit_Action_Noun_Vacuum_AlignmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`совмещение карты пылесоса`)
};

export const audit_action_noun_vacuum_command = /** @type {(inputs: Audit_Action_Noun_Vacuum_CommandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`команду пылесоса`)
};

export const audit_action_noun_vacuum_links = /** @type {(inputs: Audit_Action_Noun_Vacuum_LinksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`связи комнат с картой пылесоса`)
};

export const audit_action_noun_webhook = /** @type {(inputs: Audit_Action_Noun_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`вебхук`)
};

export const audit_action_noun_webhook_secret = /** @type {(inputs: Audit_Action_Noun_Webhook_SecretInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`секрет вебхука`)
};

export const audit_action_noun_webhooks = /** @type {(inputs: Audit_Action_Noun_WebhooksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`вебхуки`)
};

export const audit_action_noun_zigbee_connection = /** @type {(inputs: Audit_Action_Noun_Zigbee_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`соединение Zigbee2MQTT`)
};

export const audit_action_noun_zigbee_settings = /** @type {(inputs: Audit_Action_Noun_Zigbee_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`настройки Zigbee2MQTT`)
};

export const audit_action_phrase = /** @type {(inputs: Audit_Action_PhraseInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.verb} ${i?.noun}`)
};

export const audit_action_verb_added = /** @type {(inputs: Audit_Action_Verb_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавили`)
};

export const audit_action_verb_applied = /** @type {(inputs: Audit_Action_Verb_AppliedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применили`)
};

export const audit_action_verb_attempted = /** @type {(inputs: Audit_Action_Verb_AttemptedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Попытались выполнить`)
};

export const audit_action_verb_changed = /** @type {(inputs: Audit_Action_Verb_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменили`)
};

export const audit_action_verb_completed = /** @type {(inputs: Audit_Action_Verb_CompletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершили`)
};

export const audit_action_verb_confirmed = /** @type {(inputs: Audit_Action_Verb_ConfirmedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердили`)
};

export const audit_action_verb_created = /** @type {(inputs: Audit_Action_Verb_CreatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создали`)
};

export const audit_action_verb_deactivated = /** @type {(inputs: Audit_Action_Verb_DeactivatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Деактивировали`)
};

export const audit_action_verb_deleted = /** @type {(inputs: Audit_Action_Verb_DeletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалили`)
};

export const audit_action_verb_disabled = /** @type {(inputs: Audit_Action_Verb_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключили`)
};

export const audit_action_verb_discovered = /** @type {(inputs: Audit_Action_Verb_DiscoveredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Получили`)
};

export const audit_action_verb_enabled = /** @type {(inputs: Audit_Action_Verb_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включили`)
};

export const audit_action_verb_ended = /** @type {(inputs: Audit_Action_Verb_EndedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершили`)
};

export const audit_action_verb_extended = /** @type {(inputs: Audit_Action_Verb_ExtendedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продлили`)
};

export const audit_action_verb_marked = /** @type {(inputs: Audit_Action_Verb_MarkedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отметили`)
};

export const audit_action_verb_prepared = /** @type {(inputs: Audit_Action_Verb_PreparedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подготовили`)
};

export const audit_action_verb_raised = /** @type {(inputs: Audit_Action_Verb_RaisedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создали`)
};

export const audit_action_verb_ran = /** @type {(inputs: Audit_Action_Verb_RanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выполнили`)
};

export const audit_action_verb_removed = /** @type {(inputs: Audit_Action_Verb_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Убрали`)
};

export const audit_action_verb_requested = /** @type {(inputs: Audit_Action_Verb_RequestedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запросили`)
};

export const audit_action_verb_reset = /** @type {(inputs: Audit_Action_Verb_ResetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросили`)
};

export const audit_action_verb_restored = /** @type {(inputs: Audit_Action_Verb_RestoredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Восстановили`)
};

export const audit_action_verb_rotated = /** @type {(inputs: Audit_Action_Verb_RotatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сменили`)
};

export const audit_action_verb_sent = /** @type {(inputs: Audit_Action_Verb_SentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отправили`)
};

export const audit_action_verb_set = /** @type {(inputs: Audit_Action_Verb_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Задали`)
};

export const audit_action_verb_simulated = /** @type {(inputs: Audit_Action_Verb_SimulatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сымитировали`)
};

export const audit_action_verb_started = /** @type {(inputs: Audit_Action_Verb_StartedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустили`)
};

export const audit_action_verb_stopped = /** @type {(inputs: Audit_Action_Verb_StoppedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановили`)
};

export const audit_action_verb_summarized = /** @type {(inputs: Audit_Action_Verb_SummarizedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подвели итоги для`)
};

export const audit_action_verb_superseded = /** @type {(inputs: Audit_Action_Verb_SupersededInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменили`)
};

export const audit_action_verb_synced = /** @type {(inputs: Audit_Action_Verb_SyncedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Синхронизировали`)
};

export const audit_action_verb_tested = /** @type {(inputs: Audit_Action_Verb_TestedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверили`)
};

export const audit_action_verb_toggled = /** @type {(inputs: Audit_Action_Verb_ToggledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переключили`)
};

export const audit_action_verb_triggered = /** @type {(inputs: Audit_Action_Verb_TriggeredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активировали`)
};

export const audit_action_verb_updated = /** @type {(inputs: Audit_Action_Verb_UpdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновили`)
};

export const audit_actor = /** @type {(inputs: Audit_ActorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кто`)
};

export const audit_actual = /** @type {(inputs: Audit_ActualInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменения`)
};

export const audit_after = /** @type {(inputs: Audit_AfterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`После`)
};

export const audit_before = /** @type {(inputs: Audit_BeforeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`До`)
};

export const audit_conversation = /** @type {(inputs: Audit_ConversationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Открыть беседу`)
};

export const audit_empty = /** @type {(inputs: Audit_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет записей, соответствующих поиску.`)
};

export const audit_entity = /** @type {(inputs: Audit_EntityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Объект`)
};

export const audit_json = /** @type {(inputs: Audit_JsonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Разница JSON`)
};

export const audit_json_details = /** @type {(inputs: Audit_Json_DetailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Данные JSON`)
};

export const audit_new = /** @type {(inputs: Audit_NewInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Новых изменений: ${i?.count}`)
};

export const audit_no_change = /** @type {(inputs: Audit_No_ChangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменений не зарегистрировано.`)
};

export const audit_operation = /** @type {(inputs: Audit_OperationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Операция`)
};

export const audit_parent = /** @type {(inputs: Audit_ParentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Открыть исходную операцию`)
};

export const audit_property = /** @type {(inputs: Audit_PropertyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Свойство`)
};

export const audit_proposed = /** @type {(inputs: Audit_ProposedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предложенные изменения`)
};

export const audit_result = /** @type {(inputs: Audit_ResultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Результат`)
};

export const audit_since = /** @type {(inputs: Audit_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`За период`)
};

export const audit_source = /** @type {(inputs: Audit_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источник`)
};

export const audit_time = /** @type {(inputs: Audit_TimeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Время`)
};

export const audit_type = /** @type {(inputs: Audit_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const auth_bootstrap_help = /** @type {(inputs: Auth_Bootstrap_HelpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Прочитайте токен в файле ${i?.path} на сервере.`)
};

export const auth_bootstrap_token = /** @type {(inputs: Auth_Bootstrap_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузочный токен`)
};

export const auth_choose_password = /** @type {(inputs: Auth_Choose_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прежде чем продолжить, выберите пароль.`)
};

export const auth_confirm_new_password = /** @type {(inputs: Auth_Confirm_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердите новый пароль`)
};

export const auth_confirm_password = /** @type {(inputs: Auth_Confirm_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердите пароль`)
};

export const auth_create_user = /** @type {(inputs: Auth_Create_UserInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать пользователя`)
};

export const auth_create_user_failed = /** @type {(inputs: Auth_Create_User_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать пользователя.`)
};

export const auth_login_failed = /** @type {(inputs: Auth_Login_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось войти в систему. Проверьте свое имя пользователя и пароль.`)
};

export const auth_name = /** @type {(inputs: Auth_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const auth_new_password = /** @type {(inputs: Auth_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новый пароль`)
};

export const auth_password = /** @type {(inputs: Auth_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароль`)
};

export const auth_password_complexity = /** @type {(inputs: Auth_Password_ComplexityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте заглавную букву, строчную букву и цифру.`)
};

export const auth_password_hint = /** @type {(inputs: Auth_Password_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Используйте не менее ${i?.count} символов, включая заглавную букву, строчную букву и цифру.`)
};

export const auth_password_minimum = /** @type {(inputs: Auth_Password_MinimumInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Пароль должен содержать не менее ${i?.count} символа.`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Пароль должен содержать не менее ${i?.count} символов.`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Пароль должен содержать не менее ${i?.count} символов.`);
	return /** @type {LocalizedString} */ (`Пароль должен содержать не менее ${i?.count} символов.`)
	
};

export const auth_password_set = /** @type {(inputs: Auth_Password_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароль установлен`)
};

export const auth_passwords_mismatch = /** @type {(inputs: Auth_Passwords_MismatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароли не совпадают.`)
};

export const auth_set_a_new_password = /** @type {(inputs: Auth_Set_A_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить новый пароль`)
};

export const auth_set_new_password = /** @type {(inputs: Auth_Set_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить новый пароль`)
};

export const auth_set_password = /** @type {(inputs: Auth_Set_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить пароль`)
};

export const auth_set_password_failed = /** @type {(inputs: Auth_Set_Password_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось установить пароль.`)
};

export const auth_setup = /** @type {(inputs: Auth_SetupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройка`)
};

export const auth_setup_description = /** @type {(inputs: Auth_Setup_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создайте первого пользователя. Это будет ваша учётная запись администратора.`)
};

export const auth_setup_welcome = /** @type {(inputs: Auth_Setup_WelcomeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добро пожаловать в Hive!`)
};

export const auth_sign_in = /** @type {(inputs: Auth_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Войти`)
};

export const auth_sign_in_title = /** @type {(inputs: Auth_Sign_In_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вход`)
};

export const auth_username = /** @type {(inputs: Auth_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя пользователя`)
};

export const auth_welcome_choose_password = /** @type {(inputs: Auth_Welcome_Choose_PasswordInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добро пожаловать, ${i?.name}. Прежде чем продолжить, выберите пароль.`)
};

export const auto_add_devices = /** @type {(inputs: Auto_Add_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавлять новые устройства автоматически`)
};

export const automation_action_activate_scene = /** @type {(inputs: Automation_Action_Activate_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активировать сцену`)
};

export const automation_action_activate_scene_description = /** @type {(inputs: Automation_Action_Activate_Scene_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активирует сцену`)
};

export const automation_action_change_value = /** @type {(inputs: Automation_Action_Change_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить значение`)
};

export const automation_action_change_value_description = /** @type {(inputs: Automation_Action_Change_Value_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменяет числовое значение на заданную величину`)
};

export const automation_action_clear_alarm = /** @type {(inputs: Automation_Action_Clear_AlarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрыть оповещение`)
};

export const automation_action_clear_alarm_description = /** @type {(inputs: Automation_Action_Clear_Alarm_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрывает соответствующее оповещение`)
};

export const automation_action_configure_device = /** @type {(inputs: Automation_Action_Configure_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Конфигурировать устройство`)
};

export const automation_action_configure_device_description = /** @type {(inputs: Automation_Action_Configure_Device_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменяет постоянные настройки устройства`)
};

export const automation_action_cycle_scenes = /** @type {(inputs: Automation_Action_Cycle_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цикл сцен`)
};

export const automation_action_cycle_scenes_description = /** @type {(inputs: Automation_Action_Cycle_Scenes_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переходит к следующей сцене в упорядоченном списке`)
};

export const automation_action_raise_alarm = /** @type {(inputs: Automation_Action_Raise_AlarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать оповещение`)
};

export const automation_action_raise_alarm_description = /** @type {(inputs: Automation_Action_Raise_Alarm_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создаёт или обновляет оповещение`)
};

export const automation_action_run_effect = /** @type {(inputs: Automation_Action_Run_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустить эффект`)
};

export const automation_action_run_effect_description = /** @type {(inputs: Automation_Action_Run_Effect_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускает эффект на подходящих устройствах`)
};

export const automation_action_set_state = /** @type {(inputs: Automation_Action_Set_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить состояние`)
};

export const automation_action_set_state_description = /** @type {(inputs: Automation_Action_Set_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устанавливает одно или несколько значений состояния устройства`)
};

export const automation_action_toggle_state = /** @type {(inputs: Automation_Action_Toggle_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переключить состояние`)
};

export const automation_action_toggle_state_description = /** @type {(inputs: Automation_Action_Toggle_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переключает питание для устройства, группы или комнаты`)
};

export const automation_add_trigger = /** @type {(inputs: Automation_Add_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить триггер`)
};

export const automation_change_delta = /** @type {(inputs: Automation_Change_DeltaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дельта`)
};

export const automation_change_no_fields = /** @type {(inputs: Automation_Change_No_FieldsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для выбранного объекта нет регулируемых числовых полей.`)
};

export const automation_change_range = /** @type {(inputs: Automation_Change_RangeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Диапазон: ${i?.minimum} – ${i?.maximum}`)
};

export const automation_change_select_field = /** @type {(inputs: Automation_Change_Select_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать поле`)
};

export const automation_change_value = /** @type {(inputs: Automation_Change_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Значение`)
};

export const automation_code_ambiguous_name = /** @type {(inputs: Automation_Code_Ambiguous_NameInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Несколько совпадений для «${i?.name}»; используйте идентификатор`)
};

export const automation_code_check_json = /** @type {(inputs: Automation_Code_Check_JsonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверьте синтаксис JSON в отмеченной строке.`)
};

export const automation_code_duplicate_id = /** @type {(inputs: Automation_Code_Duplicate_IdInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Идентификатор «${i?.id}» используется дважды`)
};

export const automation_code_expected_array = /** @type {(inputs: Automation_Code_Expected_ArrayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидался список`)
};

export const automation_code_expected_number = /** @type {(inputs: Automation_Code_Expected_NumberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидалось число`)
};

export const automation_code_expected_object = /** @type {(inputs: Automation_Code_Expected_ObjectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидался объект`)
};

export const automation_code_expected_string = /** @type {(inputs: Automation_Code_Expected_StringInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидался текст`)
};

export const automation_code_invalid_duration = /** @type {(inputs: Automation_Code_Invalid_DurationInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`«${i?.value}» — не длительность вида 10s, 5m или 1h`)
};

export const automation_code_invalid_name = /** @type {(inputs: Automation_Code_Invalid_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имена определений состоят из букв, цифр и подчёркиваний`)
};

export const automation_code_invalid_time = /** @type {(inputs: Automation_Code_Invalid_TimeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`«${i?.value}» — не время вида 07:30`)
};

export const automation_code_invalid_value = /** @type {(inputs: Automation_Code_Invalid_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Недопустимое значение для «${i?.key}»`)
};

export const automation_code_key_after = /** @type {(inputs: Automation_Code_Key_AfterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выполняется после`)
};

export const automation_code_key_all = /** @type {(inputs: Automation_Code_Key_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все устройства совпадают`)
};

export const automation_code_key_any = /** @type {(inputs: Automation_Code_Key_AnyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Любое устройство совпадает`)
};

export const automation_code_key_avg = /** @type {(inputs: Automation_Code_Key_AvgInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Среднее`)
};

export const automation_code_key_between = /** @type {(inputs: Automation_Code_Key_BetweenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Между`)
};

export const automation_code_key_count = /** @type {(inputs: Automation_Code_Key_CountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Число совпадающих устройств`)
};

export const automation_code_key_days = /** @type {(inputs: Automation_Code_Key_DaysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дни`)
};

export const automation_code_key_define = /** @type {(inputs: Automation_Code_Key_DefineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Определения`)
};

export const automation_code_key_effect = /** @type {(inputs: Automation_Code_Key_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект`)
};

export const automation_code_key_event_type = /** @type {(inputs: Automation_Code_Key_Event_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип события`)
};

export const automation_code_key_field = /** @type {(inputs: Automation_Code_Key_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поле`)
};

export const automation_code_key_filters = /** @type {(inputs: Automation_Code_Key_FiltersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фильтры`)
};

export const automation_code_key_graph = /** @type {(inputs: Automation_Code_Key_GraphInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Граф`)
};

export const automation_code_key_id = /** @type {(inputs: Automation_Code_Key_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор`)
};

export const automation_code_key_max = /** @type {(inputs: Automation_Code_Key_MaxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Максимум`)
};

export const automation_code_key_message = /** @type {(inputs: Automation_Code_Key_MessageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сообщение`)
};

export const automation_code_key_min = /** @type {(inputs: Automation_Code_Key_MinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Минимум`)
};

export const automation_code_key_name = /** @type {(inputs: Automation_Code_Key_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название`)
};

export const automation_code_key_not = /** @type {(inputs: Automation_Code_Key_NotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не`)
};

export const automation_code_key_rules = /** @type {(inputs: Automation_Code_Key_RulesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Правила`)
};

export const automation_code_key_scene_active = /** @type {(inputs: Automation_Code_Key_Scene_ActiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена активна`)
};

export const automation_code_key_settings = /** @type {(inputs: Automation_Code_Key_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройки`)
};

export const automation_code_key_since = /** @type {(inputs: Automation_Code_Key_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Без изменений в течение`)
};

export const automation_code_key_state = /** @type {(inputs: Automation_Code_Key_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

export const automation_code_key_target = /** @type {(inputs: Automation_Code_Key_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Определение`)
};

export const automation_code_key_where = /** @type {(inputs: Automation_Code_Key_WhereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выборка`)
};

export const automation_code_kind_scene = /** @type {(inputs: Automation_Code_Kind_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена`)
};

export const automation_code_kind_webhook = /** @type {(inputs: Automation_Code_Kind_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхук`)
};

export const automation_code_macro_args = /** @type {(inputs: Automation_Code_Macro_ArgsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Неверное число аргументов для «${i?.name}»`)
};

export const automation_code_missing_key = /** @type {(inputs: Automation_Code_Missing_KeyInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Не хватает «${i?.key}»`)
};

export const automation_code_needs_trigger = /** @type {(inputs: Automation_Code_Needs_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перед включением автоматизации добавьте триггер.`)
};

export const automation_code_one_of = /** @type {(inputs: Automation_Code_One_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Используйте ровно один из ключей ${i?.keys}`)
};

export const automation_code_rule_trigger = /** @type {(inputs: Automation_Code_Rule_TriggerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавьте триггер в правило ${i?.rule} перед включением.`)
};

export const automation_code_unknown_day = /** @type {(inputs: Automation_Code_Unknown_DayInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`«${i?.value}» — не день недели`)
};

export const automation_code_unknown_id = /** @type {(inputs: Automation_Code_Unknown_IdInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Нет элемента с идентификатором «${i?.id}»`)
};

export const automation_code_unknown_key = /** @type {(inputs: Automation_Code_Unknown_KeyInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Неизвестный ключ «${i?.key}»`)
};

export const automation_code_unknown_macro = /** @type {(inputs: Automation_Code_Unknown_MacroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Нет определения с именем «${i?.name}»`)
};

export const automation_code_unknown_name = /** @type {(inputs: Automation_Code_Unknown_NameInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Нет ничего с именем «${i?.name}»`)
};

export const automation_code_wrong_macro = /** @type {(inputs: Automation_Code_Wrong_MacroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`«${i?.name}» нельзя использовать здесь`)
};

export const automation_condition_custom = /** @type {(inputs: Automation_Condition_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пользовательский`)
};

export const automation_condition_custom_description = /** @type {(inputs: Automation_Condition_Custom_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверяет пользовательское логическое выражение`)
};

export const automation_condition_device_state = /** @type {(inputs: Automation_Condition_Device_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние устройства`)
};

export const automation_condition_device_state_description = /** @type {(inputs: Automation_Condition_Device_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверяет текущее состояние устройства, группы или комнаты`)
};

export const automation_condition_invert = /** @type {(inputs: Automation_Condition_InvertInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Инвертировать условие`)
};

export const automation_condition_inverted = /** @type {(inputs: Automation_Condition_InvertedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`НЕ (${i?.condition})`)
};

export const automation_condition_time_window = /** @type {(inputs: Automation_Condition_Time_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Окно времени`)
};

export const automation_condition_time_window_description = /** @type {(inputs: Automation_Condition_Time_Window_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выполняется в настроенном временном диапазоне`)
};

export const automation_condition_weekday = /** @type {(inputs: Automation_Condition_WeekdayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`День недели`)
};

export const automation_condition_weekday_description = /** @type {(inputs: Automation_Condition_Weekday_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срабатывает в выбранные дни`)
};

export const automation_editor_add_node = /** @type {(inputs: Automation_Editor_Add_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить узел`)
};

export const automation_editor_auto = /** @type {(inputs: Automation_Editor_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматически`)
};

export const automation_editor_change_icon = /** @type {(inputs: Automation_Editor_Change_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить значок`)
};

export const automation_editor_code = /** @type {(inputs: Automation_Editor_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Код`)
};

export const automation_editor_copy_nodes = /** @type {(inputs: Automation_Editor_Copy_NodesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать выбранные узлы`)
};

export const automation_editor_copy_trigger_condition = /** @type {(inputs: Automation_Editor_Copy_Trigger_ConditionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать условие триггера`)
};

export const automation_editor_delete_description = /** @type {(inputs: Automation_Editor_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»? Это действие невозможно отменить.`)
};

export const automation_editor_delete_failed = /** @type {(inputs: Automation_Editor_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить автоматизацию.`)
};

export const automation_editor_delete_title = /** @type {(inputs: Automation_Editor_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить автоматизацию`)
};

export const automation_editor_edit = /** @type {(inputs: Automation_Editor_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать`)
};

export const automation_editor_fallback = /** @type {(inputs: Automation_Editor_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизация`)
};

export const automation_editor_fire_failed = /** @type {(inputs: Automation_Editor_Fire_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось запустить триггер.`)
};

export const automation_editor_fire_trigger = /** @type {(inputs: Automation_Editor_Fire_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустить`)
};

export const automation_editor_free = /** @type {(inputs: Automation_Editor_FreeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вручную`)
};

export const automation_editor_graph_aria = /** @type {(inputs: Automation_Editor_Graph_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Граф автоматизации`)
};

export const automation_editor_live = /** @type {(inputs: Automation_Editor_LiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В реальном времени`)
};

export const automation_editor_lock = /** @type {(inputs: Automation_Editor_LockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокировать`)
};

export const automation_editor_name_placeholder = /** @type {(inputs: Automation_Editor_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название автоматизации`)
};

export const automation_editor_paste = /** @type {(inputs: Automation_Editor_PasteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставить узлы`)
};

export const automation_editor_paste_nodes = /** @type {(inputs: Automation_Editor_Paste_NodesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставить скопированные узлы`)
};

export const automation_editor_save_failed = /** @type {(inputs: Automation_Editor_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить автоматизацию.`)
};

export const automation_editor_sort = /** @type {(inputs: Automation_Editor_SortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сортировать`)
};

export const automation_editor_unlock = /** @type {(inputs: Automation_Editor_UnlockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Разблокировать`)
};

export const automation_editor_visual = /** @type {(inputs: Automation_Editor_VisualInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Визуальный`)
};

export const automation_graph_input_required = /** @type {(inputs: Automation_Graph_Input_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключите вход к пути от триггера`)
};

export const automation_graph_invalid_operator = /** @type {(inputs: Automation_Graph_Invalid_OperatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неподдерживаемый оператор`)
};

export const automation_node_action = /** @type {(inputs: Automation_Node_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действие`)
};

export const automation_node_add_scene = /** @type {(inputs: Automation_Node_Add_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить сцену`)
};

export const automation_node_advanced = /** @type {(inputs: Automation_Node_AdvancedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расширенный`)
};

export const automation_node_after = /** @type {(inputs: Automation_Node_AfterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`После`)
};

export const automation_node_after_hour = /** @type {(inputs: Automation_Node_After_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Час начала`)
};

export const automation_node_after_minute = /** @type {(inputs: Automation_Node_After_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Минута начала`)
};

export const automation_node_alarm_auto = /** @type {(inputs: Automation_Node_Alarm_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматически`)
};

export const automation_node_alarm_id_clear_placeholder = /** @type {(inputs: Automation_Node_Alarm_Id_Clear_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор закрываемого оповещения`)
};

export const automation_node_alarm_id_placeholder = /** @type {(inputs: Automation_Node_Alarm_Id_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор оповещения (например, humidity.high)`)
};

export const automation_node_alarm_message_placeholder = /** @type {(inputs: Automation_Node_Alarm_Message_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сообщение на странице оповещений`)
};

export const automation_node_alarm_one_shot = /** @type {(inputs: Automation_Node_Alarm_One_ShotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Однократно`)
};

export const automation_node_before = /** @type {(inputs: Automation_Node_BeforeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перед`)
};

export const automation_node_before_hour = /** @type {(inputs: Automation_Node_Before_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Час окончания`)
};

export const automation_node_before_minute = /** @type {(inputs: Automation_Node_Before_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Минута окончания`)
};

export const automation_node_condition = /** @type {(inputs: Automation_Node_ConditionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Условие`)
};

export const automation_node_condition_expression = /** @type {(inputs: Automation_Node_Condition_ExpressionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выражение условия`)
};

export const automation_node_cooldown = /** @type {(inputs: Automation_Node_CooldownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пауза между запусками`)
};

export const automation_node_cooldown_about = /** @type {(inputs: Automation_Node_Cooldown_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О паузе между запусками`)
};

export const automation_node_cooldown_help = /** @type {(inputs: Automation_Node_Cooldown_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игнорирует совпадающие события в течение этого интервала.`)
};

export const automation_node_cooldown_short = /** @type {(inputs: Automation_Node_Cooldown_ShortInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`П: ${i?.duration}`)
};

export const automation_node_cron_placeholder = /** @type {(inputs: Automation_Node_Cron_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`* * * * * *  (sec min hr dom mon dow)`)
};

export const automation_node_custom_expression_placeholder = /** @type {(inputs: Automation_Node_Custom_Expression_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выражение, например time.hour >= 21`)
};

export const automation_node_deleted_scene = /** @type {(inputs: Automation_Node_Deleted_SceneInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалённая сцена (${i?.id})`)
};

export const automation_node_event_availability = /** @type {(inputs: Automation_Node_Event_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доступность`)
};

export const automation_node_event_device_added = /** @type {(inputs: Automation_Node_Event_Device_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство добавлено`)
};

export const automation_node_event_device_removed = /** @type {(inputs: Automation_Node_Event_Device_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство удалено`)
};

export const automation_node_event_state_changed = /** @type {(inputs: Automation_Node_Event_State_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние изменилось`)
};

export const automation_node_event_value_placeholder = /** @type {(inputs: Automation_Node_Event_Value_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Значение события (например, одиночное)`)
};

export const automation_node_filter_type = /** @type {(inputs: Automation_Node_Filter_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const automation_node_grace = /** @type {(inputs: Automation_Node_GraceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Допуск`)
};

export const automation_node_grace_about = /** @type {(inputs: Automation_Node_Grace_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О допуске триггера`)
};

export const automation_node_grace_help = /** @type {(inputs: Automation_Node_Grace_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохраняет триггер активным, чтобы И/ИЛИ могло объединить его с последующими событиями.`)
};

export const automation_node_grace_short = /** @type {(inputs: Automation_Node_Grace_ShortInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Д: ${i?.duration}`)
};

export const automation_node_hold = /** @type {(inputs: Automation_Node_HoldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В течение`)
};

export const automation_node_hold_about = /** @type {(inputs: Automation_Node_Hold_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О длительности`)
};

export const automation_node_hold_device = /** @type {(inputs: Automation_Node_Hold_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство для отсчёта времени удержания`)
};

export const automation_node_hold_help = /** @type {(inputs: Automation_Node_Hold_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срабатывает, когда условие остаётся истинным указанное время по текущему состоянию устройства. Повторно — только после того, как условие станет ложным.`)
};

export const automation_node_hold_pending = /** @type {(inputs: Automation_Node_Hold_PendingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сработает через ${i?.duration}`)
};

export const automation_node_hours = /** @type {(inputs: Automation_Node_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`часы`)
};

export const automation_node_kind = /** @type {(inputs: Automation_Node_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const automation_node_minutes = /** @type {(inputs: Automation_Node_MinutesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`минуты`)
};

export const automation_node_missing_scenes = /** @type {(inputs: Automation_Node_Missing_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отсутствующие сцены`)
};

export const automation_node_move_down = /** @type {(inputs: Automation_Node_Move_DownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переместить вниз`)
};

export const automation_node_move_up = /** @type {(inputs: Automation_Node_Move_UpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переместить вверх`)
};

export const automation_node_no_scenes = /** @type {(inputs: Automation_Node_No_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет доступных сцен — сначала создайте сцены.`)
};

export const automation_node_pick_device_configure = /** @type {(inputs: Automation_Node_Pick_Device_ConfigureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройство для настройки.`)
};

export const automation_node_removed = /** @type {(inputs: Automation_Node_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалено`)
};

export const automation_node_schedule_at = /** @type {(inputs: Automation_Node_Schedule_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В указанное время`)
};

export const automation_node_schedule_custom = /** @type {(inputs: Automation_Node_Schedule_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Произвольный cron`)
};

export const automation_node_schedule_every = /** @type {(inputs: Automation_Node_Schedule_EveryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Каждый`)
};

export const automation_node_schedule_hour = /** @type {(inputs: Automation_Node_Schedule_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Время расписания`)
};

export const automation_node_schedule_interval = /** @type {(inputs: Automation_Node_Schedule_IntervalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интервал расписания`)
};

export const automation_node_schedule_minute = /** @type {(inputs: Automation_Node_Schedule_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Минута расписания`)
};

export const automation_node_schedule_second = /** @type {(inputs: Automation_Node_Schedule_SecondInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Секунда расписания`)
};

export const automation_node_seconds = /** @type {(inputs: Automation_Node_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`секунды`)
};

export const automation_node_select_action = /** @type {(inputs: Automation_Node_Select_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать действие`)
};

export const automation_node_select_condition = /** @type {(inputs: Automation_Node_Select_ConditionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать условие`)
};

export const automation_node_select_device = /** @type {(inputs: Automation_Node_Select_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать устройство`)
};

export const automation_node_select_effect = /** @type {(inputs: Automation_Node_Select_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать эффект`)
};

export const automation_node_select_event = /** @type {(inputs: Automation_Node_Select_EventInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать событие`)
};

export const automation_node_select_property = /** @type {(inputs: Automation_Node_Select_PropertyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать свойство`)
};

export const automation_node_select_scene = /** @type {(inputs: Automation_Node_Select_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать сцену`)
};

export const automation_node_select_target = /** @type {(inputs: Automation_Node_Select_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать объект`)
};

export const automation_node_select_trigger = /** @type {(inputs: Automation_Node_Select_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать триггер`)
};

export const automation_node_select_value = /** @type {(inputs: Automation_Node_Select_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать значение`)
};

export const automation_node_select_webhook = /** @type {(inputs: Automation_Node_Select_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать вебхук`)
};

export const automation_node_severity = /** @type {(inputs: Automation_Node_SeverityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Важность`)
};

export const automation_node_severity_high = /** @type {(inputs: Automation_Node_Severity_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Высокая`)
};

export const automation_node_severity_low = /** @type {(inputs: Automation_Node_Severity_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Низкая`)
};

export const automation_node_severity_medium = /** @type {(inputs: Automation_Node_Severity_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Средняя`)
};

export const automation_node_simple = /** @type {(inputs: Automation_Node_SimpleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Простой`)
};

export const automation_node_trigger = /** @type {(inputs: Automation_Node_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Триггер`)
};

export const automation_node_value_placeholder = /** @type {(inputs: Automation_Node_Value_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`значение`)
};

export const automation_node_webhook_disabled = /** @type {(inputs: Automation_Node_Webhook_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключено`)
};

export const automation_node_webhook_enabled = /** @type {(inputs: Automation_Node_Webhook_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено`)
};

export const automation_operator_and = /** @type {(inputs: Automation_Operator_AndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`И`)
};

export const automation_operator_delay = /** @type {(inputs: Automation_Operator_DelayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Задержка`)
};

export const automation_operator_or = /** @type {(inputs: Automation_Operator_OrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ИЛИ`)
};

export const automation_operator_title = /** @type {(inputs: Automation_Operator_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оператор`)
};

export const automation_panel_close = /** @type {(inputs: Automation_Panel_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрыть`)
};

export const automation_panel_macro_hint = /** @type {(inputs: Automation_Panel_Macro_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Этот узел использует определение. Измените его в режиме кода.`)
};

export const automation_review_definitions = /** @type {(inputs: Automation_Review_DefinitionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверьте определения в режиме кода.`)
};

export const automation_review_graph = /** @type {(inputs: Automation_Review_GraphInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверьте связи между шагами.`)
};

export const automation_review_node = /** @type {(inputs: Automation_Review_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверьте настройки этого шага.`)
};

export const automation_review_reference = /** @type {(inputs: Automation_Review_ReferenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цель недоступна. Выберите другую.`)
};

export const automation_schedule_at_days = /** @type {(inputs: Automation_Schedule_At_DaysInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`В ${i?.time}, ${i?.days}`)
};

export const automation_schedule_every_day_at = /** @type {(inputs: Automation_Schedule_Every_Day_AtInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Каждый день в ${i?.time}`)
};

export const automation_schedule_every_hours = /** @type {(inputs: Automation_Schedule_Every_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Каждый час`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Каждые ${i?.count} часа`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Каждые ${i?.count} часов`);
	return /** @type {LocalizedString} */ (`Каждые ${i?.count} часа`)
	
};

export const automation_schedule_every_minutes = /** @type {(inputs: Automation_Schedule_Every_MinutesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Каждую минуту`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Каждые ${i?.count} минуты`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Каждые ${i?.count} минут`);
	return /** @type {LocalizedString} */ (`Каждые ${i?.count} минуты`)
	
};

export const automation_schedule_every_seconds = /** @type {(inputs: Automation_Schedule_Every_SecondsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Каждую секунду`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Каждые ${i?.count} секунды`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Каждые ${i?.count} секунд`);
	return /** @type {LocalizedString} */ (`Каждые ${i?.count} секунды`)
	
};

export const automation_schedule_not_set = /** @type {(inputs: Automation_Schedule_Not_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не установлен`)
};

export const automation_state_clear_brightness = /** @type {(inputs: Automation_State_Clear_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить яркость`)
};

export const automation_state_clear_color = /** @type {(inputs: Automation_State_Clear_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить цвет`)
};

export const automation_state_clear_color_temperature = /** @type {(inputs: Automation_State_Clear_Color_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить цветовую температуру`)
};

export const automation_state_clear_fan = /** @type {(inputs: Automation_State_Clear_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить режим вентилятора`)
};

export const automation_state_clear_mode = /** @type {(inputs: Automation_State_Clear_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить режим`)
};

export const automation_state_clear_power = /** @type {(inputs: Automation_State_Clear_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить питание`)
};

export const automation_state_clear_swing = /** @type {(inputs: Automation_State_Clear_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить качание`)
};

export const automation_state_clear_target_temperature = /** @type {(inputs: Automation_State_Clear_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить заданную температуру`)
};

export const automation_state_clear_transition = /** @type {(inputs: Automation_State_Clear_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить переход`)
};

export const automation_state_color_temperature = /** @type {(inputs: Automation_State_Color_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цветовая температура`)
};

export const automation_state_fan = /** @type {(inputs: Automation_State_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вентилятор`)
};

export const automation_state_mode = /** @type {(inputs: Automation_State_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Режим`)
};

export const automation_state_no_capabilities = /** @type {(inputs: Automation_State_No_CapabilitiesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для выбранного объекта нет доступных параметров состояния.`)
};

export const automation_state_power = /** @type {(inputs: Automation_State_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Питание`)
};

export const automation_state_select_fan = /** @type {(inputs: Automation_State_Select_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать режим вентилятора`)
};

export const automation_state_select_mode = /** @type {(inputs: Automation_State_Select_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать режим`)
};

export const automation_state_select_swing = /** @type {(inputs: Automation_State_Select_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать режим качания`)
};

export const automation_state_set = /** @type {(inputs: Automation_State_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Задать`)
};

export const automation_state_swing = /** @type {(inputs: Automation_State_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Качание`)
};

export const automation_state_target_temperature = /** @type {(inputs: Automation_State_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заданная температура`)
};

export const automation_state_transition = /** @type {(inputs: Automation_State_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переход`)
};

export const automation_state_transition_seconds = /** @type {(inputs: Automation_State_Transition_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Длительность перехода в секундах`)
};

export const automation_summary_activate_scene = /** @type {(inputs: Automation_Summary_Activate_SceneInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Включить ${i?.scene}`)
};

export const automation_summary_availability = /** @type {(inputs: Automation_Summary_AvailabilityInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Доступность ${i?.device}`)
};

export const automation_summary_change_value = /** @type {(inputs: Automation_Summary_Change_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.field} ${i?.amount} на ${i?.target}`)
};

export const automation_summary_clear_alarm = /** @type {(inputs: Automation_Summary_Clear_AlarmInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сбросить тревогу ${i?.alarm}`)
};

export const automation_summary_configure = /** @type {(inputs: Automation_Summary_ConfigureInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Настроить ${i?.device}`)
};

export const automation_summary_cycle_current = /** @type {(inputs: Automation_Summary_Cycle_CurrentInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сейчас: ${i?.scene}`)
};

export const automation_summary_cycle_scenes = /** @type {(inputs: Automation_Summary_Cycle_ScenesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Цикл из ${i?.count} сцены`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Цикл из ${i?.count} сцен`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Цикл из ${i?.count} сцен`);
	return /** @type {LocalizedString} */ (`Цикл из ${i?.count} сцены`)
	
};

export const automation_summary_device_event = /** @type {(inputs: Automation_Summary_Device_EventInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.event} на ${i?.device}`)
};

export const automation_summary_raise_alarm = /** @type {(inputs: Automation_Summary_Raise_AlarmInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Тревога: ${i?.message}`)
};

export const automation_summary_run_effect = /** @type {(inputs: Automation_Summary_Run_EffectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.effect} на ${i?.target}`)
};

export const automation_summary_toggle = /** @type {(inputs: Automation_Summary_ToggleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Переключить ${i?.target}`)
};

export const automation_summary_uses_macro = /** @type {(inputs: Automation_Summary_Uses_MacroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Использует ${i?.name}`)
};

export const automation_summary_webhook = /** @type {(inputs: Automation_Summary_WebhookInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Вебхук ${i?.name}`)
};

export const automation_timing_immediate = /** @type {(inputs: Automation_Timing_ImmediateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Немедленно`)
};

export const automation_trigger_availability = /** @type {(inputs: Automation_Trigger_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доступность`)
};

export const automation_trigger_availability_description = /** @type {(inputs: Automation_Trigger_Availability_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается, когда устройство выходит в онлайн или оффлайн`)
};

export const automation_trigger_custom = /** @type {(inputs: Automation_Trigger_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пользовательский`)
};

export const automation_trigger_custom_description = /** @type {(inputs: Automation_Trigger_Custom_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается при совпадении пользовательского выражения события`)
};

export const automation_trigger_device_event = /** @type {(inputs: Automation_Trigger_Device_EventInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Событие устройства`)
};

export const automation_trigger_device_event_description = /** @type {(inputs: Automation_Trigger_Device_Event_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается при кратковременных событиях устройства`)
};

export const automation_trigger_device_state = /** @type {(inputs: Automation_Trigger_Device_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние устройства изменилось`)
};

export const automation_trigger_device_state_description = /** @type {(inputs: Automation_Trigger_Device_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается при изменении сообщаемого устройством значения`)
};

export const automation_trigger_prompt = /** @type {(inputs: Automation_Trigger_PromptInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Когда запускать эту автоматизацию?`)
};

export const automation_trigger_schedule = /** @type {(inputs: Automation_Trigger_ScheduleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расписание`)
};

export const automation_trigger_schedule_description = /** @type {(inputs: Automation_Trigger_Schedule_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается в указанное время или через заданный интервал`)
};

export const automation_trigger_webhook = /** @type {(inputs: Automation_Trigger_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Входящий вебхук`)
};

export const automation_trigger_webhook_description = /** @type {(inputs: Automation_Trigger_Webhook_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается, когда внешняя система вызывает вебхук`)
};

export const automation_validation_action_required = /** @type {(inputs: Automation_Validation_Action_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите действие`)
};

export const automation_validation_alarm_id_required = /** @type {(inputs: Automation_Validation_Alarm_Id_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите идентификатор оповещения`)
};

export const automation_validation_button_as_state = /** @type {(inputs: Automation_Validation_Button_As_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для нажатий кнопок нужен триггер «Событие устройства».`)
};

export const automation_validation_button_required = /** @type {(inputs: Automation_Validation_Button_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройство, которое сообщает о нажатиях кнопок.`)
};

export const automation_validation_change_mode_invalid = /** @type {(inputs: Automation_Validation_Change_Mode_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Режим должен быть абсолютным или процентным.`)
};

export const automation_validation_condition_required = /** @type {(inputs: Automation_Validation_Condition_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите условие`)
};

export const automation_validation_cron_required = /** @type {(inputs: Automation_Validation_Cron_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите выражение cron`)
};

export const automation_validation_delta_non_zero = /** @type {(inputs: Automation_Validation_Delta_Non_ZeroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установите ненулевую дельту`)
};

export const automation_validation_device_required = /** @type {(inputs: Automation_Validation_Device_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройство`)
};

export const automation_validation_effect_required = /** @type {(inputs: Automation_Validation_Effect_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите эффект`)
};

export const automation_validation_event_required = /** @type {(inputs: Automation_Validation_Event_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите событие`)
};

export const automation_validation_event_unsupported = /** @type {(inputs: Automation_Validation_Event_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите доступный тип нажатия.`)
};

export const automation_validation_expression_required = /** @type {(inputs: Automation_Validation_Expression_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите выражение`)
};

export const automation_validation_field_required = /** @type {(inputs: Automation_Validation_Field_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите поле`)
};

export const automation_validation_filter_number_operator_type = /** @type {(inputs: Automation_Validation_Filter_Number_Operator_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используйте числа с числовыми сравнениями`)
};

export const automation_validation_filter_path_required = /** @type {(inputs: Automation_Validation_Filter_Path_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите путь для каждого фильтра`)
};

export const automation_validation_filter_text_operator_type = /** @type {(inputs: Automation_Validation_Filter_Text_Operator_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используйте текст с текстовыми сравнениями`)
};

export const automation_validation_filter_value_required = /** @type {(inputs: Automation_Validation_Filter_Value_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите значение для каждого фильтра`)
};

export const automation_validation_filter_value_type_required = /** @type {(inputs: Automation_Validation_Filter_Value_Type_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите тип значения для каждого фильтра`)
};

export const automation_validation_interval_positive = /** @type {(inputs: Automation_Validation_Interval_PositiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установите положительный интервал`)
};

export const automation_validation_invalid_state_field = /** @type {(inputs: Automation_Validation_Invalid_State_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите доступное свойство состояния для этой цели.`)
};

export const automation_validation_json_invalid = /** @type {(inputs: Automation_Validation_Json_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Данные должны быть корректным JSON`)
};

export const automation_validation_property_required = /** @type {(inputs: Automation_Validation_Property_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите свойство`)
};

export const automation_validation_rules_required = /** @type {(inputs: Automation_Validation_Rules_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте хотя бы одно правило`)
};

export const automation_validation_scene_reference_invalid = /** @type {(inputs: Automation_Validation_Scene_Reference_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недействительная ссылка на сцену`)
};

export const automation_validation_scenes_minimum = /** @type {(inputs: Automation_Validation_Scenes_MinimumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте хотя бы две сцены`)
};

export const automation_validation_setting_invalid = /** @type {(inputs: Automation_Validation_Setting_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недопустимая настройка`)
};

export const automation_validation_setting_value_invalid = /** @type {(inputs: Automation_Validation_Setting_Value_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недопустимое значение настройки`)
};

export const automation_validation_settings_required = /** @type {(inputs: Automation_Validation_Settings_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте хотя бы один параметр`)
};

export const automation_validation_target_required = /** @type {(inputs: Automation_Validation_Target_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите объект`)
};

export const automation_validation_trigger_required = /** @type {(inputs: Automation_Validation_Trigger_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите триггер`)
};

export const automation_validation_value_required = /** @type {(inputs: Automation_Validation_Value_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить значение`)
};

export const automation_validation_webhook_required = /** @type {(inputs: Automation_Validation_Webhook_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите вебхук`)
};

export const automation_webhook_add_filter = /** @type {(inputs: Automation_Webhook_Add_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить фильтр`)
};

export const automation_webhook_filter_path_aria = /** @type {(inputs: Automation_Webhook_Filter_Path_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Путь фильтра вебхука`)
};

export const automation_webhook_filter_value_aria = /** @type {(inputs: Automation_Webhook_Filter_Value_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Значение фильтра вебхука`)
};

export const automation_webhook_filters = /** @type {(inputs: Automation_Webhook_FiltersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фильтры`)
};

export const automation_webhook_operator = /** @type {(inputs: Automation_Webhook_OperatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оператор`)
};

export const automation_webhook_operator_at_least = /** @type {(inputs: Automation_Webhook_Operator_At_LeastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не меньше`)
};

export const automation_webhook_operator_at_most = /** @type {(inputs: Automation_Webhook_Operator_At_MostInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не больше`)
};

export const automation_webhook_operator_contains = /** @type {(inputs: Automation_Webhook_Operator_ContainsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Содержит`)
};

export const automation_webhook_operator_ends_with = /** @type {(inputs: Automation_Webhook_Operator_Ends_WithInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заканчивается на`)
};

export const automation_webhook_operator_equals = /** @type {(inputs: Automation_Webhook_Operator_EqualsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Равно`)
};

export const automation_webhook_operator_exists = /** @type {(inputs: Automation_Webhook_Operator_ExistsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Существует`)
};

export const automation_webhook_operator_greater_than = /** @type {(inputs: Automation_Webhook_Operator_Greater_ThanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Больше, чем`)
};

export const automation_webhook_operator_less_than = /** @type {(inputs: Automation_Webhook_Operator_Less_ThanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Меньше`)
};

export const automation_webhook_operator_not_equals = /** @type {(inputs: Automation_Webhook_Operator_Not_EqualsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не равно`)
};

export const automation_webhook_operator_not_exists = /** @type {(inputs: Automation_Webhook_Operator_Not_ExistsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не существует`)
};

export const automation_webhook_operator_starts_with = /** @type {(inputs: Automation_Webhook_Operator_Starts_WithInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начинается с`)
};

export const automation_webhook_path = /** @type {(inputs: Automation_Webhook_PathInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Путь JSON`)
};

export const automation_webhook_remove_filter = /** @type {(inputs: Automation_Webhook_Remove_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить фильтр`)
};

export const automation_webhook_source_body = /** @type {(inputs: Automation_Webhook_Source_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тело запроса`)
};

export const automation_webhook_source_header = /** @type {(inputs: Automation_Webhook_Source_HeaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заголовок`)
};

export const automation_webhook_source_query = /** @type {(inputs: Automation_Webhook_Source_QueryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запрос`)
};

export const automation_webhook_type_boolean = /** @type {(inputs: Automation_Webhook_Type_BooleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Логический`)
};

export const automation_webhook_type_null = /** @type {(inputs: Automation_Webhook_Type_NullInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пустое значение`)
};

export const automation_webhook_type_number = /** @type {(inputs: Automation_Webhook_Type_NumberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Число`)
};

export const automation_webhook_type_text = /** @type {(inputs: Automation_Webhook_Type_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Текст`)
};

export const automation_webhook_value = /** @type {(inputs: Automation_Webhook_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Значение`)
};

export const automations_action_count = /** @type {(inputs: Automations_Action_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} действие`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} действия`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} действий`);
	return /** @type {LocalizedString} */ (`${i?.count} действия`)
	
};

export const automations_column_composition = /** @type {(inputs: Automations_Column_CompositionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состав`)
};

export const automations_column_created_by = /** @type {(inputs: Automations_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автор`)
};

export const automations_column_last_triggered = /** @type {(inputs: Automations_Column_Last_TriggeredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний запуск`)
};

export const automations_column_meta = /** @type {(inputs: Automations_Column_MetaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сведения`)
};

export const automations_column_name = /** @type {(inputs: Automations_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const automations_create = /** @type {(inputs: Automations_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать автоматизацию`)
};

export const automations_create_description = /** @type {(inputs: Automations_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назовите новую автоматизацию. Триггеры и действия можно добавить в редакторе графа.`)
};

export const automations_create_first = /** @type {(inputs: Automations_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать первую автоматизацию`)
};

export const automations_create_more = /** @type {(inputs: Automations_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать ещё`)
};

export const automations_create_short = /** @type {(inputs: Automations_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать`)
};

export const automations_creating = /** @type {(inputs: Automations_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание...`)
};

export const automations_delete_description = /** @type {(inputs: Automations_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»? Это действие невозможно отменить.`)
};

export const automations_delete_many_description = /** @type {(inputs: Automations_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбранные автоматизации и их узлы будут удалены без возможности восстановления.`)
};

export const automations_delete_many_title = /** @type {(inputs: Automations_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} автоматизацию?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} автоматизации?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} автоматизаций?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} автоматизации?`)
	
};

export const automations_delete_title = /** @type {(inputs: Automations_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить автоматизацию`)
};

export const automations_disable = /** @type {(inputs: Automations_DisableInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Отключить ${i?.name}`)
};

export const automations_edit = /** @type {(inputs: Automations_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать автоматизацию`)
};

export const automations_empty = /** @type {(inputs: Automations_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет автоматизаций`)
};

export const automations_enable = /** @type {(inputs: Automations_EnableInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Включить ${i?.name}`)
};

export const automations_error_create = /** @type {(inputs: Automations_Error_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать автоматизацию.`)
};

export const automations_error_delete = /** @type {(inputs: Automations_Error_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить автоматизацию.`)
};

export const automations_error_delete_many = /** @type {(inputs: Automations_Error_Delete_ManyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить автоматизации.`)
};

export const automations_error_icon = /** @type {(inputs: Automations_Error_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось изменить значок.`)
};

export const automations_error_rename = /** @type {(inputs: Automations_Error_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось переименовать автоматизацию.`)
};

export const automations_error_toggle = /** @type {(inputs: Automations_Error_ToggleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось переключить автоматизацию.`)
};

export const automations_filter_action = /** @type {(inputs: Automations_Filter_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действия`)
};

export const automations_filter_device = /** @type {(inputs: Automations_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const automations_filter_empty = /** @type {(inputs: Automations_Filter_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пусто`)
};

export const automations_filter_enabled = /** @type {(inputs: Automations_Filter_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено`)
};

export const automations_filter_scene = /** @type {(inputs: Automations_Filter_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена`)
};

export const automations_filter_trigger = /** @type {(inputs: Automations_Filter_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Триггер`)
};

export const automations_fired = /** @type {(inputs: Automations_FiredInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сработала ${i?.time}`)
};

export const automations_manage = /** @type {(inputs: Automations_ManageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управление`)
};

export const automations_name_placeholder = /** @type {(inputs: Automations_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название автоматизации`)
};

export const automations_no_match = /** @type {(inputs: Automations_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет автоматизаций, соответствующих вашим фильтрам.`)
};

export const automations_node_count = /** @type {(inputs: Automations_Node_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} узел`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} узла`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} узлов`);
	return /** @type {LocalizedString} */ (`${i?.count} узла`)
	
};

export const automations_operator_count = /** @type {(inputs: Automations_Operator_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} оператор`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} оператора`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} операторов`);
	return /** @type {LocalizedString} */ (`${i?.count} оператора`)
	
};

export const automations_search = /** @type {(inputs: Automations_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск автоматизаций…`)
};

export const automations_select = /** @type {(inputs: Automations_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать ${i?.name}`)
};

export const automations_title = /** @type {(inputs: Automations_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизации`)
};

export const automations_trigger_count = /** @type {(inputs: Automations_Trigger_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} триггер`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} триггера`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} триггеров`);
	return /** @type {LocalizedString} */ (`${i?.count} триггера`)
	
};

export const automations_trigger_event = /** @type {(inputs: Automations_Trigger_EventInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Событие`)
};

export const automations_trigger_schedule = /** @type {(inputs: Automations_Trigger_ScheduleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расписание`)
};

export const button_action_at = /** @type {(inputs: Button_Action_AtInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`в ${i?.time}`)
};

export const button_last_action = /** @type {(inputs: Button_Last_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последнее действие`)
};

export const button_last_seen = /** @type {(inputs: Button_Last_SeenInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последняя активность: ${i?.time}`)
};

export const button_no_action = /** @type {(inputs: Button_No_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Никаких действий не зафиксировано`)
};

export const claude_choose_model = /** @type {(inputs: Claude_Choose_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите модель`)
};

export const claude_connect_managed = /** @type {(inputs: Claude_Connect_ManagedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive использует токен из переменной окружения.`)
};

export const claude_connect_model = /** @type {(inputs: Claude_Connect_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите модель из списка, предоставленного Claude.`)
};

export const claude_connect_save = /** @type {(inputs: Claude_Connect_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включите и сохраните интеграцию, чтобы Ассистент появился в боковом меню.`)
};

export const claude_connect_token = /** @type {(inputs: Claude_Connect_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выполните claude setup-token на компьютере и вставьте токен здесь.`)
};

export const claude_model = /** @type {(inputs: Claude_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модель ассистента`)
};

export const claude_models_failed = /** @type {(inputs: Claude_Models_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить модели`)
};

export const claude_token = /** @type {(inputs: Claude_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Токен настройки`)
};

export const claude_token_keep = /** @type {(inputs: Claude_Token_KeepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Токен сохранён. Оставьте поле пустым, чтобы сохранить его`)
};

export const cleaning_add_landmark = /** @type {(inputs: Cleaning_Add_LandmarkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить точку`)
};

export const cleaning_align = /** @type {(inputs: Cleaning_AlignInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Совместить карту`)
};

export const cleaning_alignment_load_failed = /** @type {(inputs: Cleaning_Alignment_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить совмещение карт.`)
};

export const cleaning_alignment_save_failed = /** @type {(inputs: Cleaning_Alignment_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить совмещение карт.`)
};

export const cleaning_area_cleaned = /** @type {(inputs: Cleaning_Area_CleanedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Убранная площадь`)
};

export const cleaning_clean = /** @type {(inputs: Cleaning_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Убрать…`)
};

export const cleaning_clean_sensors = /** @type {(inputs: Cleaning_Clean_SensorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Очистите датчики`)
};

export const cleaning_clean_sensors_soon = /** @type {(inputs: Cleaning_Clean_Sensors_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скоро потребуется очистить датчики`)
};

export const cleaning_control = /** @type {(inputs: Cleaning_ControlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управление уборкой`)
};

export const cleaning_create_floorplan = /** @type {(inputs: Cleaning_Create_FloorplanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать план`)
};

export const cleaning_current_task = /** @type {(inputs: Cleaning_Current_TaskInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Текущая уборка`)
};

export const cleaning_diagnostics = /** @type {(inputs: Cleaning_DiagnosticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диагностика`)
};

export const cleaning_dock = /** @type {(inputs: Cleaning_DockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вернуться на базу`)
};

export const cleaning_dreame_rooms = /** @type {(inputs: Cleaning_Dreame_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты Dreame`)
};

export const cleaning_elapsed = /** @type {(inputs: Cleaning_ElapsedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прошло времени`)
};

export const cleaning_empty_bin = /** @type {(inputs: Cleaning_Empty_BinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Опустошить контейнер`)
};

export const cleaning_estimated_progress = /** @type {(inputs: Cleaning_Estimated_ProgressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расчётный ход уборки`)
};

export const cleaning_external = /** @type {(inputs: Cleaning_ExternalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запущено вне Hive`)
};

export const cleaning_external_origin = /** @type {(inputs: Cleaning_External_OriginInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вне Hive`)
};

export const cleaning_failed = /** @type {(inputs: Cleaning_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось выполнить запрос.`)
};

export const cleaning_filter = /** @type {(inputs: Cleaning_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фильтр`)
};

export const cleaning_high = /** @type {(inputs: Cleaning_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Высокая`)
};

export const cleaning_history = /** @type {(inputs: Cleaning_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`История уборок`)
};

export const cleaning_hive_rooms = /** @type {(inputs: Cleaning_Hive_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты Hive`)
};

export const cleaning_landmark_number = /** @type {(inputs: Cleaning_Landmark_NumberInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ориентир ${i?.number}`)
};

export const cleaning_landmark_partner = /** @type {(inputs: Cleaning_Landmark_PartnerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Разместите ориентир ${i?.number} на карте ${i?.map}`)
};

export const cleaning_last_seen = /** @type {(inputs: Cleaning_Last_SeenInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последние данные: ${i?.time}`)
};

export const cleaning_link_rooms = /** @type {(inputs: Cleaning_Link_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связать комнаты`)
};

export const cleaning_load_more = /** @type {(inputs: Cleaning_Load_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать ещё`)
};

export const cleaning_locate = /** @type {(inputs: Cleaning_LocateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Найти`)
};

export const cleaning_low = /** @type {(inputs: Cleaning_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Низкая`)
};

export const cleaning_main_brush = /** @type {(inputs: Cleaning_Main_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Основная щётка`)
};

export const cleaning_maintenance = /** @type {(inputs: Cleaning_MaintenanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обслуживание`)
};

export const cleaning_manufacturer = /** @type {(inputs: Cleaning_ManufacturerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Производитель`)
};

export const cleaning_map = /** @type {(inputs: Cleaning_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Карта робота`)
};

export const cleaning_map_dock = /** @type {(inputs: Cleaning_Map_DockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`База`)
};

export const cleaning_map_name = /** @type {(inputs: Cleaning_Map_NameInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Карта ${i?.id}`)
};

export const cleaning_map_room = /** @type {(inputs: Cleaning_Map_RoomInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Комната ${i?.id}`)
};

export const cleaning_map_select = /** @type {(inputs: Cleaning_Map_SelectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать сохранённую карту`)
};

export const cleaning_map_title = /** @type {(inputs: Cleaning_Map_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Карта Dreame`)
};

export const cleaning_map_zoom_in = /** @type {(inputs: Cleaning_Map_Zoom_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Увеличить`)
};

export const cleaning_map_zoom_out = /** @type {(inputs: Cleaning_Map_Zoom_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уменьшить`)
};

export const cleaning_mark_cleaned = /** @type {(inputs: Cleaning_Mark_CleanedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отметить очистку`)
};

export const cleaning_mark_replaced = /** @type {(inputs: Cleaning_Mark_ReplacedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отметить замену`)
};

export const cleaning_medium = /** @type {(inputs: Cleaning_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Средняя`)
};

export const cleaning_missing_room = /** @type {(inputs: Cleaning_Missing_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната удалена`)
};

export const cleaning_model = /** @type {(inputs: Cleaning_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модель`)
};

export const cleaning_model_id = /** @type {(inputs: Cleaning_Model_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор модели`)
};

export const cleaning_no_available = /** @type {(inputs: Cleaning_No_AvailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет доступных пылесосов.`)
};

export const cleaning_no_history = /** @type {(inputs: Cleaning_No_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Истории уборки пока нет.`)
};

export const cleaning_options = /** @type {(inputs: Cleaning_OptionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Параметры уборки`)
};

export const cleaning_overlay = /** @type {(inputs: Cleaning_OverlayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Наложение`)
};

export const cleaning_pause = /** @type {(inputs: Cleaning_PauseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пауза`)
};

export const cleaning_place_landmark = /** @type {(inputs: Cleaning_Place_LandmarkInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Разместить ориентир ${i?.number}`)
};

export const cleaning_position_unavailable = /** @type {(inputs: Cleaning_Position_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Позиция недоступна`)
};

export const cleaning_progress = /** @type {(inputs: Cleaning_ProgressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ход уборки`)
};

export const cleaning_quiet = /** @type {(inputs: Cleaning_QuietInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тихий`)
};

export const cleaning_remaining = /** @type {(inputs: Cleaning_RemainingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Осталось`)
};

export const cleaning_repeats = /** @type {(inputs: Cleaning_RepeatsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Количество проходов`)
};

export const cleaning_replace = /** @type {(inputs: Cleaning_ReplaceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменить уборку`)
};

export const cleaning_replace_filter = /** @type {(inputs: Cleaning_Replace_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Замените фильтр`)
};

export const cleaning_replace_filter_soon = /** @type {(inputs: Cleaning_Replace_Filter_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скоро потребуется заменить фильтр`)
};

export const cleaning_replace_main_brush = /** @type {(inputs: Cleaning_Replace_Main_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Замените основную щётку`)
};

export const cleaning_replace_main_brush_soon = /** @type {(inputs: Cleaning_Replace_Main_Brush_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скоро потребуется заменить основную щётку`)
};

export const cleaning_replace_side_brush = /** @type {(inputs: Cleaning_Replace_Side_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Замените боковую щётку`)
};

export const cleaning_replace_side_brush_soon = /** @type {(inputs: Cleaning_Replace_Side_Brush_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скоро потребуется заменить боковую щётку`)
};

export const cleaning_replace_title = /** @type {(inputs: Cleaning_Replace_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменить текущую уборку?`)
};

export const cleaning_resume = /** @type {(inputs: Cleaning_ResumeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжить`)
};

export const cleaning_robot = /** @type {(inputs: Cleaning_RobotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пылесос`)
};

export const cleaning_robot_settings = /** @type {(inputs: Cleaning_Robot_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройки робота`)
};

export const cleaning_rooms = /** @type {(inputs: Cleaning_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const cleaning_rotate_left = /** @type {(inputs: Cleaning_Rotate_LeftInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повернуть карту влево`)
};

export const cleaning_rotate_right = /** @type {(inputs: Cleaning_Rotate_RightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повернуть карту вправо`)
};

export const cleaning_select_robot = /** @type {(inputs: Cleaning_Select_RobotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать пылесос`)
};

export const cleaning_selection_changed = /** @type {(inputs: Cleaning_Selection_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты изменились. Проверьте выбор.`)
};

export const cleaning_sensors = /** @type {(inputs: Cleaning_SensorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Датчики`)
};

export const cleaning_shared_rooms = /** @type {(inputs: Cleaning_Shared_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эти комнаты имеют общую зону уборки.`)
};

export const cleaning_show_on_map = /** @type {(inputs: Cleaning_Show_On_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показывать пылесос на карте Hive`)
};

export const cleaning_side_brush = /** @type {(inputs: Cleaning_Side_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Боковая щётка`)
};

export const cleaning_standard = /** @type {(inputs: Cleaning_StandardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Стандартный`)
};

export const cleaning_start = /** @type {(inputs: Cleaning_StartInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начать уборку`)
};

export const cleaning_start_new = /** @type {(inputs: Cleaning_Start_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начать новую`)
};

export const cleaning_status_attention = /** @type {(inputs: Cleaning_Status_AttentionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Требуется внимание`)
};

export const cleaning_status_cancelled = /** @type {(inputs: Cleaning_Status_CancelledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановлено`)
};

export const cleaning_status_cleaning = /** @type {(inputs: Cleaning_Status_CleaningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уборка`)
};

export const cleaning_status_completed = /** @type {(inputs: Cleaning_Status_CompletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершено`)
};

export const cleaning_status_docked = /** @type {(inputs: Cleaning_Status_DockedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`На базе`)
};

export const cleaning_status_ended = /** @type {(inputs: Cleaning_Status_EndedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закончено · результат неизвестен`)
};

export const cleaning_status_failed = /** @type {(inputs: Cleaning_Status_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибка`)
};

export const cleaning_status_idle = /** @type {(inputs: Cleaning_Status_IdleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидание`)
};

export const cleaning_status_offline = /** @type {(inputs: Cleaning_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не в сети`)
};

export const cleaning_status_paused = /** @type {(inputs: Cleaning_Status_PausedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Приостановлено`)
};

export const cleaning_status_returning = /** @type {(inputs: Cleaning_Status_ReturningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Возвращается`)
};

export const cleaning_status_starting = /** @type {(inputs: Cleaning_Status_StartingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запускается`)
};

export const cleaning_status_stopping = /** @type {(inputs: Cleaning_Status_StoppingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Останавливается`)
};

export const cleaning_status_unknown = /** @type {(inputs: Cleaning_Status_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неизвестно`)
};

export const cleaning_stop = /** @type {(inputs: Cleaning_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановить`)
};

export const cleaning_strong = /** @type {(inputs: Cleaning_StrongInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сильный`)
};

export const cleaning_suction = /** @type {(inputs: Cleaning_SuctionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мощность`)
};

export const cleaning_title = /** @type {(inputs: Cleaning_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уборка`)
};

export const cleaning_turbo = /** @type {(inputs: Cleaning_TurboInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Турбо`)
};

export const cleaning_water = /** @type {(inputs: Cleaning_WaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подача воды`)
};

export const cleaning_whole_apartment = /** @type {(inputs: Cleaning_Whole_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вся квартира`)
};

export const color_picker_aria = /** @type {(inputs: Color_Picker_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оттенок и насыщенность`)
};

export const common_add_to = /** @type {(inputs: Common_Add_ToInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить`)
};

export const common_back = /** @type {(inputs: Common_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назад`)
};

export const common_brand_name = /** @type {(inputs: Common_Brand_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Saffron Hive`)
};

export const common_cancel = /** @type {(inputs: Common_CancelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отмена`)
};

export const common_clear = /** @type {(inputs: Common_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Очистить`)
};

export const common_close = /** @type {(inputs: Common_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрыть`)
};

export const common_complete = /** @type {(inputs: Common_CompleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершено`)
};

export const common_confirm = /** @type {(inputs: Common_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердить`)
};

export const common_continue = /** @type {(inputs: Common_ContinueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжить`)
};

export const common_copied = /** @type {(inputs: Common_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопировано!`)
};

export const common_copy = /** @type {(inputs: Common_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать`)
};

export const common_copy_id = /** @type {(inputs: Common_Copy_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать идентификатор`)
};

export const common_delete = /** @type {(inputs: Common_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить`)
};

export const common_disable = /** @type {(inputs: Common_DisableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключить`)
};

export const common_dismiss = /** @type {(inputs: Common_DismissInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрыть`)
};

export const common_edit = /** @type {(inputs: Common_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать`)
};

export const common_enable = /** @type {(inputs: Common_EnableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включить`)
};

export const common_error_generic = /** @type {(inputs: Common_Error_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Что-то пошло не так.`)
};

export const common_error_load_data = /** @type {(inputs: Common_Error_Load_DataInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить данные.`)
};

export const common_error_server_unreachable = /** @type {(inputs: Common_Error_Server_UnreachableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет связи с Hive. Проверьте подключение и повторите попытку.`)
};

export const common_error_try_again = /** @type {(inputs: Common_Error_Try_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Попробуйте ещё раз или вернитесь к панели управления.`)
};

export const common_in_progress = /** @type {(inputs: Common_In_ProgressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В ходе выполнения`)
};

export const common_loading = /** @type {(inputs: Common_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка…`)
};

export const common_no = /** @type {(inputs: Common_NoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет`)
};

export const common_paste = /** @type {(inputs: Common_PasteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставить`)
};

export const common_pause = /** @type {(inputs: Common_PauseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пауза`)
};

export const common_remove = /** @type {(inputs: Common_RemoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить`)
};

export const common_rename = /** @type {(inputs: Common_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переименовать`)
};

export const common_resume = /** @type {(inputs: Common_ResumeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжить`)
};

export const common_save = /** @type {(inputs: Common_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранить`)
};

export const common_saving = /** @type {(inputs: Common_SavingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранение…`)
};

export const common_search = /** @type {(inputs: Common_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск…`)
};

export const common_search_clear = /** @type {(inputs: Common_Search_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Очистить поиск`)
};

export const common_select = /** @type {(inputs: Common_SelectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать`)
};

export const common_successful = /** @type {(inputs: Common_SuccessfulInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Успешно`)
};

export const common_supported = /** @type {(inputs: Common_SupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поддерживается`)
};

export const common_time_hour_placeholder = /** @type {(inputs: Common_Time_Hour_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ЧЧ`)
};

export const common_time_minute_placeholder = /** @type {(inputs: Common_Time_Minute_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ММ`)
};

export const common_time_second_placeholder = /** @type {(inputs: Common_Time_Second_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`СС`)
};

export const common_try_again = /** @type {(inputs: Common_Try_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Попробуйте ещё раз`)
};

export const common_unknown_value = /** @type {(inputs: Common_Unknown_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Неизвестный (${i?.value})`)
};

export const common_unsupported = /** @type {(inputs: Common_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не поддерживается`)
};

export const common_uploading = /** @type {(inputs: Common_UploadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка…`)
};

export const common_yes = /** @type {(inputs: Common_YesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Да`)
};

export const connection_attention = /** @type {(inputs: Connection_AttentionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибка`)
};

export const connection_authentication_failed = /** @type {(inputs: Connection_Authentication_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось выполнить аутентификацию. Проверьте учётные данные.`)
};

export const connection_configuration = /** @type {(inputs: Connection_ConfigurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверьте сохранённые настройки подключения.`)
};

export const connection_connected = /** @type {(inputs: Connection_ConnectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключено`)
};

export const connection_connecting = /** @type {(inputs: Connection_ConnectingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключение`)
};

export const connection_discovery = /** @type {(inputs: Connection_DiscoveryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск устройств`)
};

export const connection_dns = /** @type {(inputs: Connection_DnsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибка DNS.`)
};

export const connection_failed = /** @type {(inputs: Connection_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Соединение не удалось.`)
};

export const connection_local_only = /** @type {(inputs: Connection_Local_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Только локально`)
};

export const connection_retry_now = /** @type {(inputs: Connection_Retry_NowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повторить сейчас`)
};

export const connection_settings = /** @type {(inputs: Connection_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройки подключения`)
};

export const connection_subscription = /** @type {(inputs: Connection_SubscriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срок действия плана Tuya истёк. Продлите его для синхронизации.`)
};

export const connection_test = /** @type {(inputs: Connection_TestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверить соединение`)
};

export const connection_timeout = /** @type {(inputs: Connection_TimeoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Превышено время ожидания подключения.`)
};

export const connection_tls_failed = /** @type {(inputs: Connection_Tls_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось установить защищённое соединение.`)
};

export const connection_unavailable = /** @type {(inputs: Connection_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интеграция недоступна.`)
};

export const connection_unconfigured = /** @type {(inputs: Connection_UnconfiguredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интеграция не настроена.`)
};

export const connection_unreachable = /** @type {(inputs: Connection_UnreachableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось подключиться к сервису.`)
};

export const connection_waiting_bridge = /** @type {(inputs: Connection_Waiting_BridgeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидание Zigbee2MQTT`)
};

export const connection_waiting_retry = /** @type {(inputs: Connection_Waiting_RetryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ожидание повтора`)
};

export const contact_name = /** @type {(inputs: Contact_NameInputs) => LocalizedString} */ (i) => {
	if (i?.role === "door") return /** @type {LocalizedString} */ (`Дверь`);
	if (i?.role === "window") return /** @type {LocalizedString} */ (`Окно`);
	return /** @type {LocalizedString} */ (`Контакт`)
	
};

export const contact_summary_multiple = /** @type {(inputs: Contact_Summary_MultipleInputs) => LocalizedString} */ (i) => {const openPlural = registry.plural("ru", i?.open, {});
	const openPluralExact = i?.open;
	const unknownPlural = registry.plural("ru", i?.unknown, {});
	const unknownPluralExact = i?.unknown;
	if (i?.role === "door" && openPluralExact === "0" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`Нет открытых дверей`);
	if (i?.role === "door" && openPlural === "one" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} дверь открыта`);
	if (i?.role === "door" && openPlural === "few" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} двери открыты`);
	if (i?.role === "door" && openPlural === "many" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} дверей открыто`);
	if (i?.role === "door" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} двери открыты`);
	if (i?.role === "window" && openPluralExact === "0" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`Нет открытых окон`);
	if (i?.role === "window" && openPlural === "one" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} окно открыто`);
	if (i?.role === "window" && openPlural === "few" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} окна открыты`);
	if (i?.role === "window" && openPlural === "many" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} окон открыто`);
	if (i?.role === "window" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} окна открыты`);
	if (openPluralExact === "0" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`Нет разомкнутых контактов`);
	if (openPlural === "one" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} контакт разомкнут`);
	if (openPlural === "few" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты`);
	if (openPlural === "many" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} контактов разомкнуто`);
	if (unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты`);
	if (i?.role === "door" && openPluralExact === "0" && unknownPlural === "one") return /** @type {LocalizedString} */ (`Нет открытых дверей, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "one" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} дверь открыта, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "few" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "many" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} дверей открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPluralExact === "0" && unknownPlural === "one") return /** @type {LocalizedString} */ (`Нет открытых окон, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "one" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} окно открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "few" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "many" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} окон открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (openPluralExact === "0" && unknownPlural === "one") return /** @type {LocalizedString} */ (`Нет разомкнутых контактов, неизвестно: ${i?.unknown}`);
	if (openPlural === "one" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} контакт разомкнут, неизвестно: ${i?.unknown}`);
	if (openPlural === "few" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (openPlural === "many" && unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} контактов разомкнуто, неизвестно: ${i?.unknown}`);
	if (unknownPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPluralExact === "0" && unknownPlural === "few") return /** @type {LocalizedString} */ (`Нет открытых дверей, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "one" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} дверь открыта, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "few" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "many" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} дверей открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPluralExact === "0" && unknownPlural === "few") return /** @type {LocalizedString} */ (`Нет открытых окон, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "one" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} окно открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "few" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "many" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} окон открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (openPluralExact === "0" && unknownPlural === "few") return /** @type {LocalizedString} */ (`Нет разомкнутых контактов, неизвестно: ${i?.unknown}`);
	if (openPlural === "one" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} контакт разомкнут, неизвестно: ${i?.unknown}`);
	if (openPlural === "few" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (openPlural === "many" && unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} контактов разомкнуто, неизвестно: ${i?.unknown}`);
	if (unknownPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPluralExact === "0" && unknownPlural === "many") return /** @type {LocalizedString} */ (`Нет открытых дверей, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "one" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} дверь открыта, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "few" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "many" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} дверей открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPluralExact === "0" && unknownPlural === "many") return /** @type {LocalizedString} */ (`Нет открытых окон, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "one" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} окно открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "few" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "many" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} окон открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (openPluralExact === "0" && unknownPlural === "many") return /** @type {LocalizedString} */ (`Нет разомкнутых контактов, неизвестно: ${i?.unknown}`);
	if (openPlural === "one" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} контакт разомкнут, неизвестно: ${i?.unknown}`);
	if (openPlural === "few" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (openPlural === "many" && unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} контактов разомкнуто, неизвестно: ${i?.unknown}`);
	if (unknownPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPluralExact === "0") return /** @type {LocalizedString} */ (`Нет открытых дверей, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} дверь открыта, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} дверей открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "door") return /** @type {LocalizedString} */ (`${i?.open} двери открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPluralExact === "0") return /** @type {LocalizedString} */ (`Нет открытых окон, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} окно открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} окон открыто, неизвестно: ${i?.unknown}`);
	if (i?.role === "window") return /** @type {LocalizedString} */ (`${i?.open} окна открыты, неизвестно: ${i?.unknown}`);
	if (openPluralExact === "0") return /** @type {LocalizedString} */ (`Нет разомкнутых контактов, неизвестно: ${i?.unknown}`);
	if (openPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} контакт разомкнут, неизвестно: ${i?.unknown}`);
	if (openPlural === "few") return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`);
	if (openPlural === "many") return /** @type {LocalizedString} */ (`${i?.open} контактов разомкнуто, неизвестно: ${i?.unknown}`);
	return /** @type {LocalizedString} */ (`${i?.open} контакта разомкнуты, неизвестно: ${i?.unknown}`)
	
};

export const contact_summary_single = /** @type {(inputs: Contact_Summary_SingleInputs) => LocalizedString} */ (i) => {
	if (i?.role === "door" && i?.state === "open") return /** @type {LocalizedString} */ (`Дверь открыта`);
	if (i?.role === "door" && i?.state === "closed") return /** @type {LocalizedString} */ (`Дверь закрыта`);
	if (i?.role === "door") return /** @type {LocalizedString} */ (`Состояние двери неизвестно`);
	if (i?.role === "window" && i?.state === "open") return /** @type {LocalizedString} */ (`Окно открыто`);
	if (i?.role === "window" && i?.state === "closed") return /** @type {LocalizedString} */ (`Окно закрыто`);
	if (i?.role === "window") return /** @type {LocalizedString} */ (`Состояние окна неизвестно`);
	if (i?.state === "open") return /** @type {LocalizedString} */ (`Контакт разомкнут`);
	if (i?.state === "closed") return /** @type {LocalizedString} */ (`Контакт замкнут`);
	return /** @type {LocalizedString} */ (`Состояние контакта неизвестно`)
	
};

export const dashboard_apartment = /** @type {(inputs: Dashboard_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Квартира`)
};

export const dashboard_no_integrations = /** @type {(inputs: Dashboard_No_IntegrationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интеграций пока нет.`)
};

export const dashboard_no_integrations_help = /** @type {(inputs: Dashboard_No_Integrations_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключите интеграцию, чтобы обнаружить устройства и начать настройку дома.`)
};

export const dashboard_no_rooms = /** @type {(inputs: Dashboard_No_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты ещё не настроены.`)
};

export const dashboard_no_rooms_help = /** @type {(inputs: Dashboard_No_Rooms_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создайте комнаты и распределите устройства, чтобы наполнить панель управления.`)
};

export const dashboard_rooms = /** @type {(inputs: Dashboard_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const dashboard_setup_integration = /** @type {(inputs: Dashboard_Setup_IntegrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настроить первую интеграцию`)
};

export const data_viewer_add = /** @type {(inputs: Data_Viewer_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить`)
};

export const data_viewer_add_source = /** @type {(inputs: Data_Viewer_Add_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить источник`)
};

export const data_viewer_add_source_description = /** @type {(inputs: Data_Viewer_Add_Source_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройства, комнаты, группы или квартиру для отображения на графике.`)
};

export const data_viewer_apartment = /** @type {(inputs: Data_Viewer_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Квартира`)
};

export const data_viewer_apartment_all = /** @type {(inputs: Data_Viewer_Apartment_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Квартира (все устройства)`)
};

export const data_viewer_devices_buttons = /** @type {(inputs: Data_Viewer_Devices_ButtonsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кнопки`)
};

export const data_viewer_devices_lights = /** @type {(inputs: Data_Viewer_Devices_LightsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лампы`)
};

export const data_viewer_devices_other = /** @type {(inputs: Data_Viewer_Devices_OtherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Другие устройства`)
};

export const data_viewer_devices_plugs = /** @type {(inputs: Data_Viewer_Devices_PlugsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Розетки`)
};

export const data_viewer_devices_sensors = /** @type {(inputs: Data_Viewer_Devices_SensorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Датчики`)
};

export const data_viewer_devices_speakers = /** @type {(inputs: Data_Viewer_Devices_SpeakersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Динамики`)
};

export const data_viewer_empty = /** @type {(inputs: Data_Viewer_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте источник, чтобы начать.`)
};

export const data_viewer_groups = /** @type {(inputs: Data_Viewer_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Группы`)
};

export const data_viewer_no_samples = /** @type {(inputs: Data_Viewer_No_SamplesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Данные не записаны.`)
};

export const data_viewer_remove_source = /** @type {(inputs: Data_Viewer_Remove_SourceInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить ${i?.name}`)
};

export const data_viewer_rooms = /** @type {(inputs: Data_Viewer_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const data_viewer_sources = /** @type {(inputs: Data_Viewer_SourcesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источники`)
};

export const data_viewer_title = /** @type {(inputs: Data_Viewer_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Анализ данных`)
};

export const device_adjust_climate_named = /** @type {(inputs: Device_Adjust_Climate_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Настроить климат для ${i?.name}`)
};

export const device_adjust_named = /** @type {(inputs: Device_Adjust_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Настроить ${i?.name}`)
};

export const device_apply = /** @type {(inputs: Device_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применить`)
};

export const device_back_to_devices = /** @type {(inputs: Device_Back_To_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вернуться к устройствам`)
};

export const device_brightness = /** @type {(inputs: Device_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Яркость`)
};

export const device_charging = /** @type {(inputs: Device_ChargingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заряжается`)
};

export const device_color = /** @type {(inputs: Device_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвет`)
};

export const device_command_failed = /** @type {(inputs: Device_Command_FailedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Не удалось выполнить: ${i?.name}`)
};

export const device_command_sent = /** @type {(inputs: Device_Command_SentInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: команда отправлена`)
};

export const device_config_about = /** @type {(inputs: Device_Config_AboutInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`О ${i?.name}`)
};

export const device_config_add_one = /** @type {(inputs: Device_Config_Add_OneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте хотя бы одну настройку.`)
};

export const device_config_add_setting = /** @type {(inputs: Device_Config_Add_SettingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить настройку`)
};

export const device_config_remove = /** @type {(inputs: Device_Config_RemoveInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить ${i?.name}`)
};

export const device_config_section_climate = /** @type {(inputs: Device_Config_Section_ClimateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Температура и влажность`)
};

export const device_config_section_indicator = /** @type {(inputs: Device_Config_Section_IndicatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Индикатор`)
};

export const device_config_section_light = /** @type {(inputs: Device_Config_Section_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Освещённость`)
};

export const device_config_section_other = /** @type {(inputs: Device_Config_Section_OtherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прочее`)
};

export const device_config_section_presence = /** @type {(inputs: Device_Config_Section_PresenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Присутствие и движение`)
};

export const device_configuration_failed = /** @type {(inputs: Device_Configuration_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось применить настройки устройства.`)
};

export const device_configuration_timeout = /** @type {(inputs: Device_Configuration_TimeoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство не подтвердило свои настройки. Попробуйте применить их ещё раз.`)
};

export const device_control = /** @type {(inputs: Device_ControlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управление`)
};

export const device_controls_disabled = /** @type {(inputs: Device_Controls_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Элементы управления недоступны, пока это устройство отключено.`)
};

export const device_controls_enable_help = /** @type {(inputs: Device_Controls_Enable_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Снова включите параметр «Включено», чтобы управлять устройством.`)
};

export const device_copy_id = /** @type {(inputs: Device_Copy_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопировать идентификатор устройства`)
};

export const device_detached = /** @type {(inputs: Device_DetachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключите интеграцию снова, чтобы включить устройство.`)
};

export const device_diagnostics = /** @type {(inputs: Device_DiagnosticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диагностика`)
};

export const device_fan = /** @type {(inputs: Device_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вентилятор`)
};

export const device_flags_all = /** @type {(inputs: Device_Flags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все`)
};

export const device_flags_none = /** @type {(inputs: Device_Flags_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет`)
};

export const device_flags_summary = /** @type {(inputs: Device_Flags_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Включено ${i?.count} из ${i?.total}`)
};

export const device_fully_charged = /** @type {(inputs: Device_Fully_ChargedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Полностью заряжено`)
};

export const device_generic = /** @type {(inputs: Device_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const device_history = /** @type {(inputs: Device_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`История`)
};

export const device_id = /** @type {(inputs: Device_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор устройства`)
};

export const device_image_alt = /** @type {(inputs: Device_Image_AltInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} устройство`)
};

export const device_info = /** @type {(inputs: Device_InfoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Информация об устройстве`)
};

export const device_last_reading = /** @type {(inputs: Device_Last_ReadingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последнее значение · ${i?.time}`)
};

export const device_memberships_empty = /** @type {(inputs: Device_Memberships_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пока нет ни в одной комнате или группе.`)
};

export const device_memberships_search = /** @type {(inputs: Device_Memberships_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск комнат и групп…`)
};

export const device_mode = /** @type {(inputs: Device_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Режим`)
};

export const device_name = /** @type {(inputs: Device_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя устройства`)
};

export const device_no_outages = /** @type {(inputs: Device_No_OutagesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключений не зафиксировано`)
};

export const device_no_state = /** @type {(inputs: Device_No_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для этого устройства нет информации о состоянии.`)
};

export const device_not_found = /** @type {(inputs: Device_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство не найдено`)
};

export const device_not_found_help = /** @type {(inputs: Device_Not_Found_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство, которое вы ищете, не существует или было удалено.`)
};

export const device_outage_ongoing = /** @type {(inputs: Device_Outage_OngoingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Всё ещё не в сети`)
};

export const device_power = /** @type {(inputs: Device_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Питание`)
};

export const device_recent_outages = /** @type {(inputs: Device_Recent_OutagesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недавние отключения`)
};

export const device_roles = /** @type {(inputs: Device_RolesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Роли`)
};

export const device_roles_appliance = /** @type {(inputs: Device_Roles_ApplianceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прибор`)
};

export const device_roles_contact = /** @type {(inputs: Device_Roles_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Контакт`)
};

export const device_roles_controls = /** @type {(inputs: Device_Roles_ControlsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Элементы управления`)
};

export const device_roles_general_contact = /** @type {(inputs: Device_Roles_General_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Общий контакт`)
};

export const device_roles_used_in_map = /** @type {(inputs: Device_Roles_Used_In_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используется на карте`)
};

export const device_save_failed = /** @type {(inputs: Device_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить устройство.`)
};

export const device_select_fan = /** @type {(inputs: Device_Select_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать вентилятор`)
};

export const device_select_mode = /** @type {(inputs: Device_Select_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать режим`)
};

export const device_select_speed = /** @type {(inputs: Device_Select_SpeedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать скорость`)
};

export const device_select_swing = /** @type {(inputs: Device_Select_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать режим качания`)
};

export const device_settings = /** @type {(inputs: Device_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройки`)
};

export const device_status = /** @type {(inputs: Device_StatusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

export const device_swing = /** @type {(inputs: Device_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Качание`)
};

export const device_target = /** @type {(inputs: Device_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заданная температура`)
};

export const device_target_temperature = /** @type {(inputs: Device_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заданная температура`)
};

export const device_temperature_lower = /** @type {(inputs: Device_Temperature_LowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Понизить температуру`)
};

export const device_temperature_raise = /** @type {(inputs: Device_Temperature_RaiseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повысить температуру`)
};

export const device_toggle_named = /** @type {(inputs: Device_Toggle_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Переключить ${i?.name}`)
};

export const device_type_button = /** @type {(inputs: Device_Type_ButtonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кнопка`)
};

export const device_type_climate = /** @type {(inputs: Device_Type_ClimateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Климат`)
};

export const device_type_hub = /** @type {(inputs: Device_Type_HubInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Хаб`)
};

export const device_type_light = /** @type {(inputs: Device_Type_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лампа`)
};

export const device_type_plug = /** @type {(inputs: Device_Type_PlugInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Розетка`)
};

export const device_type_sensor = /** @type {(inputs: Device_Type_SensorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Датчик`)
};

export const device_type_speaker = /** @type {(inputs: Device_Type_SpeakerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Динамик`)
};

export const device_type_switch = /** @type {(inputs: Device_Type_SwitchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выключатель`)
};

export const device_type_unknown = /** @type {(inputs: Device_Type_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неизвестно`)
};

export const device_update = /** @type {(inputs: Device_UpdateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновить`)
};

export const device_white = /** @type {(inputs: Device_WhiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Белый свет`)
};

export const devices_actions = /** @type {(inputs: Devices_ActionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действия устройства`)
};

export const devices_add_to_action = /** @type {(inputs: Devices_Add_To_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить в комнату или группу`)
};

export const devices_add_to_description = /** @type {(inputs: Devices_Add_To_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите одну или несколько комнат и групп для этого устройства.`)
};

export const devices_add_to_generic = /** @type {(inputs: Devices_Add_To_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить в комнаты или группы`)
};

export const devices_add_to_title = /** @type {(inputs: Devices_Add_To_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавить ${i?.name} в комнаты или группы`)
};

export const devices_brightness_named = /** @type {(inputs: Devices_Brightness_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: яркость`)
};

export const devices_disable = /** @type {(inputs: Devices_DisableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключить устройство`)
};

export const devices_edit = /** @type {(inputs: Devices_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить устройство`)
};

export const devices_enable = /** @type {(inputs: Devices_EnableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включить устройство`)
};

export const devices_new = /** @type {(inputs: Devices_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новые устройства`)
};

export const devices_no_match = /** @type {(inputs: Devices_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ни одно устройство не соответствует вашим фильтрам.`)
};

export const devices_none = /** @type {(inputs: Devices_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет устройств`)
};

export const devices_offline = /** @type {(inputs: Devices_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оффлайн`)
};

export const devices_online = /** @type {(inputs: Devices_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Онлайн`)
};

export const devices_search = /** @type {(inputs: Devices_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск устройств…`)
};

export const devices_trigger_event = /** @type {(inputs: Devices_Trigger_EventInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Вызвать событие ${i?.name}`)
};

export const dreame_connect_account = /** @type {(inputs: Dreame_Connect_AccountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите адрес электронной почты и пароль Dreamehome.`)
};

export const dreame_connect_managed = /** @type {(inputs: Dreame_Connect_ManagedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите адрес электронной почты Dreamehome.`)
};

export const dreame_connect_region = /** @type {(inputs: Dreame_Connect_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите тот же облачный сервер, что и в приложении.`)
};

export const dreame_connect_save = /** @type {(inputs: Dreame_Connect_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включите интеграцию и сохраните, чтобы найти пылесосы.`)
};

export const dreame_email = /** @type {(inputs: Dreame_EmailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Электронная почта Dreamehome`)
};

export const dreame_password = /** @type {(inputs: Dreame_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароль в приложении`)
};

export const dreame_read = /** @type {(inputs: Dreame_ReadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прочитать данные`)
};

export const dreame_region = /** @type {(inputs: Dreame_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Облачный сервер`)
};

export const dreame_region_cn = /** @type {(inputs: Dreame_Region_CnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Китай`)
};

export const dreame_region_eu = /** @type {(inputs: Dreame_Region_EuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Европа`)
};

export const dreame_region_in = /** @type {(inputs: Dreame_Region_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Индия`)
};

export const dreame_region_kr = /** @type {(inputs: Dreame_Region_KrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Южная Корея`)
};

export const dreame_region_ru = /** @type {(inputs: Dreame_Region_RuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Россия`)
};

export const dreame_region_sg = /** @type {(inputs: Dreame_Region_SgInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сингапур`)
};

export const dreame_region_us = /** @type {(inputs: Dreame_Region_UsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Северная Америка`)
};

export const editor_changed_elsewhere = /** @type {(inputs: Editor_Changed_ElsewhereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Этот объект изменён в другом месте.`)
};

export const editor_reload_saved = /** @type {(inputs: Editor_Reload_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузить сохранённую версию`)
};

export const editor_reload_warning = /** @type {(inputs: Editor_Reload_WarningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`При загрузке сохранённой версии вы потеряете несохранённые изменения.`)
};

export const effect_action_run = /** @type {(inputs: Effect_Action_RunInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустить`)
};

export const effect_back = /** @type {(inputs: Effect_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вернуться к эффектам`)
};

export const effect_cap_brightness = /** @type {(inputs: Effect_Cap_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Яркость`)
};

export const effect_cap_color = /** @type {(inputs: Effect_Cap_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвет`)
};

export const effect_cap_color_temp = /** @type {(inputs: Effect_Cap_Color_TempInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цветовая температура`)
};

export const effect_cap_on_off = /** @type {(inputs: Effect_Cap_On_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено/выключено`)
};

export const effect_change_icon = /** @type {(inputs: Effect_Change_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить значок`)
};

export const effect_deleted = /** @type {(inputs: Effect_DeletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект удалён`)
};

export const effect_fallback = /** @type {(inputs: Effect_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект`)
};

export const effect_load_failed = /** @type {(inputs: Effect_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить эффект.`)
};

export const effect_name_label = /** @type {(inputs: Effect_Name_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название эффекта`)
};

export const effect_native_read_only = /** @type {(inputs: Effect_Native_Read_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффекты устройства нельзя редактировать`)
};

export const effect_not_found = /** @type {(inputs: Effect_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект не найден`)
};

export const effect_not_found_help = /** @type {(inputs: Effect_Not_Found_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект, который вы ищете, не существует или был удалён.`)
};

export const effect_running_saved = /** @type {(inputs: Effect_Running_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запущена последняя сохранённая версия эффекта. Сохраните изменения, чтобы запустить текущую версию.`)
};

export const effect_save_failed = /** @type {(inputs: Effect_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить эффект.`)
};

export const effect_timeline_add_clip_to = /** @type {(inputs: Effect_Timeline_Add_Clip_ToInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавить клип на ${i?.name}`)
};

export const effect_timeline_add_track = /** @type {(inputs: Effect_Timeline_Add_TrackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить дорожку`)
};

export const effect_timeline_add_track_first = /** @type {(inputs: Effect_Timeline_Add_Track_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перед вставкой добавьте дорожку`)
};

export const effect_timeline_aria = /** @type {(inputs: Effect_Timeline_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Шкала времени эффекта`)
};

export const effect_timeline_brightness_summary = /** @type {(inputs: Effect_Timeline_Brightness_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Яркость ${i?.value}`)
};

export const effect_timeline_brightness_value = /** @type {(inputs: Effect_Timeline_Brightness_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Яркость (${i?.value})`)
};

export const effect_timeline_clip_count = /** @type {(inputs: Effect_Timeline_Clip_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} клип`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} клипа`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} клипов`);
	return /** @type {LocalizedString} */ (`${i?.count} клипа`)
	
};

export const effect_timeline_copy_clip = /** @type {(inputs: Effect_Timeline_Copy_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопировать клип`)
};

export const effect_timeline_drag_loop_end = /** @type {(inputs: Effect_Timeline_Drag_Loop_EndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перетащите, чтобы задать конец цикла`)
};

export const effect_timeline_duration = /** @type {(inputs: Effect_Timeline_DurationInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Продолжительность ${i?.duration}`)
};

export const effect_timeline_edit_clip = /** @type {(inputs: Effect_Timeline_Edit_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать клип`)
};

export const effect_timeline_empty = /** @type {(inputs: Effect_Timeline_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дорожек пока нет. Добавьте дорожку, чтобы начать.`)
};

export const effect_timeline_end_gap = /** @type {(inputs: Effect_Timeline_End_GapInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Конец: ${i?.end} (интервал ${i?.gap})`)
};

export const effect_timeline_fit = /** @type {(inputs: Effect_Timeline_FitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вписать в область просмотра`)
};

export const effect_timeline_loop = /** @type {(inputs: Effect_Timeline_LoopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повтор`)
};

export const effect_timeline_loop_effect = /** @type {(inputs: Effect_Timeline_Loop_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Зациклить эффект`)
};

export const effect_timeline_mireds = /** @type {(inputs: Effect_Timeline_MiredsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Миреды: ${i?.value}`)
};

export const effect_timeline_native = /** @type {(inputs: Effect_Timeline_NativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект устройства`)
};

export const effect_timeline_native_fallback = /** @type {(inputs: Effect_Timeline_Native_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`(Эффект устройства)`)
};

export const effect_timeline_no_native = /** @type {(inputs: Effect_Timeline_No_NativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет доступных эффектов устройства`)
};

export const effect_timeline_no_space_new = /** @type {(inputs: Effect_Timeline_No_Space_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет свободного места на этом треке для нового клипа`)
};

export const effect_timeline_no_space_paste = /** @type {(inputs: Effect_Timeline_No_Space_PasteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет свободного места на этом треке для вставленного клипа`)
};

export const effect_timeline_on_off = /** @type {(inputs: Effect_Timeline_On_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено/выключено`)
};

export const effect_timeline_paste_clip = /** @type {(inputs: Effect_Timeline_Paste_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставить клип`)
};

export const effect_timeline_random_transition = /** @type {(inputs: Effect_Timeline_Random_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Случайный переход`)
};

export const effect_timeline_remove_clip = /** @type {(inputs: Effect_Timeline_Remove_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить клип`)
};

export const effect_timeline_remove_track = /** @type {(inputs: Effect_Timeline_Remove_TrackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить дорожку`)
};

export const effect_timeline_required = /** @type {(inputs: Effect_Timeline_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Требуется:`)
};

export const effect_timeline_resize_clip = /** @type {(inputs: Effect_Timeline_Resize_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить размер клипа`)
};

export const effect_timeline_start_ms = /** @type {(inputs: Effect_Timeline_Start_MsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начало (мс)`)
};

export const effect_timeline_start_ms_aria = /** @type {(inputs: Effect_Timeline_Start_Ms_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начало в миллисекундах`)
};

export const effect_timeline_state = /** @type {(inputs: Effect_Timeline_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

export const effect_timeline_title = /** @type {(inputs: Effect_Timeline_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Шкала времени`)
};

export const effect_timeline_track = /** @type {(inputs: Effect_Timeline_TrackInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Дорожка ${i?.number}`)
};

export const effect_timeline_track_count = /** @type {(inputs: Effect_Timeline_Track_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} дорожка`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} дорожки`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} дорожек`);
	return /** @type {LocalizedString} */ (`${i?.count} дорожки`)
	
};

export const effect_timeline_tracks = /** @type {(inputs: Effect_Timeline_TracksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дорожки`)
};

export const effect_timeline_transition = /** @type {(inputs: Effect_Timeline_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переход (мс)`)
};

export const effect_timeline_transition_aria = /** @type {(inputs: Effect_Timeline_Transition_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переход в миллисекундах`)
};

export const effect_timeline_transition_max = /** @type {(inputs: Effect_Timeline_Transition_MaxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Макс. переход (мс)`)
};

export const effect_timeline_transition_max_aria = /** @type {(inputs: Effect_Timeline_Transition_Max_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Максимальный переход в миллисекундах`)
};

export const effect_timeline_transition_min = /** @type {(inputs: Effect_Timeline_Transition_MinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мин. переход (мс)`)
};

export const effect_timeline_transition_min_aria = /** @type {(inputs: Effect_Timeline_Transition_Min_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Минимальный переход в миллисекундах`)
};

export const effect_timeline_zoom_in = /** @type {(inputs: Effect_Timeline_Zoom_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Увеличить масштаб`)
};

export const effect_timeline_zoom_out = /** @type {(inputs: Effect_Timeline_Zoom_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уменьшить масштаб`)
};

export const effect_validation_clip_start_negative = /** @type {(inputs: Effect_Validation_Clip_Start_NegativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начало клипа должно быть нулевым или положительным.`)
};

export const effect_validation_config_invalid = /** @type {(inputs: Effect_Validation_Config_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недопустимая конфигурация клипа`)
};

export const effect_validation_duration_negative = /** @type {(inputs: Effect_Validation_Duration_NegativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжительность должна быть нулевой или положительной.`)
};

export const effect_validation_loop_duration_positive = /** @type {(inputs: Effect_Validation_Loop_Duration_PositiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для повторяющегося эффекта нужна положительная длительность.`)
};

export const effect_validation_name_required = /** @type {(inputs: Effect_Validation_Name_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите имя`)
};

export const effect_validation_overlap = /** @type {(inputs: Effect_Validation_OverlapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Клипы на треке не могут перекрываться`)
};

export const effect_validation_past_loop = /** @type {(inputs: Effect_Validation_Past_LoopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Клип выходит за конец цикла`)
};

export const effect_validation_transition_invalid = /** @type {(inputs: Effect_Validation_Transition_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недопустимые границы перехода клипа`)
};

export const effects_column_created_by = /** @type {(inputs: Effects_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автор`)
};

export const effects_column_details = /** @type {(inputs: Effects_Column_DetailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подробности`)
};

export const effects_column_name = /** @type {(inputs: Effects_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const effects_column_required = /** @type {(inputs: Effects_Column_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использует`)
};

export const effects_column_source = /** @type {(inputs: Effects_Column_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источник`)
};

export const effects_create = /** @type {(inputs: Effects_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать эффект`)
};

export const effects_create_first = /** @type {(inputs: Effects_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать первый эффект`)
};

export const effects_create_more = /** @type {(inputs: Effects_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать ещё`)
};

export const effects_create_short = /** @type {(inputs: Effects_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать`)
};

export const effects_creating = /** @type {(inputs: Effects_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание...`)
};

export const effects_delete_description = /** @type {(inputs: Effects_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»? Это действие нельзя отменить. Сцены и автоматизации, использующие этот эффект, потребуется обновить.`)
};

export const effects_delete_many_description = /** @type {(inputs: Effects_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбранные эффекты будут удалены без возможности восстановления. Сцены и автоматизации, использующие их, потребуется обновить.`)
};

export const effects_delete_many_title = /** @type {(inputs: Effects_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} эффект?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} эффекта?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} эффектов?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} эффекта?`)
	
};

export const effects_delete_title = /** @type {(inputs: Effects_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить эффект`)
};

export const effects_edit = /** @type {(inputs: Effects_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать эффект`)
};

export const effects_empty = /** @type {(inputs: Effects_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет эффектов`)
};

export const effects_error_create = /** @type {(inputs: Effects_Error_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать эффект.`)
};

export const effects_error_delete = /** @type {(inputs: Effects_Error_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить эффект.`)
};

export const effects_error_delete_many = /** @type {(inputs: Effects_Error_Delete_ManyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить эффекты.`)
};

export const effects_error_icon = /** @type {(inputs: Effects_Error_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось изменить значок.`)
};

export const effects_error_rename = /** @type {(inputs: Effects_Error_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось переименовать эффект.`)
};

export const effects_hive_group = /** @type {(inputs: Effects_Hive_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффекты Hive`)
};

export const effects_kind = /** @type {(inputs: Effects_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const effects_loop = /** @type {(inputs: Effects_LoopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Циклический`)
};

export const effects_managed_zigbee = /** @type {(inputs: Effects_Managed_ZigbeeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управляется устройством`)
};

export const effects_name_placeholder = /** @type {(inputs: Effects_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название эффекта`)
};

export const effects_no_confirmation = /** @type {(inputs: Effects_No_ConfirmationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект запрошен, но ни одно устройство его не подтвердило.`)
};

export const effects_no_match = /** @type {(inputs: Effects_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет эффектов, соответствующих вашим фильтрам.`)
};

export const effects_no_required_capabilities = /** @type {(inputs: Effects_No_Required_CapabilitiesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Возможности не используются`)
};

export const effects_once = /** @type {(inputs: Effects_OnceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Однократный`)
};

export const effects_pattern_description = /** @type {(inputs: Effects_Pattern_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Распределите цвета по лампам или зонам ленты и выберите, как они будут двигаться.`)
};

export const effects_picker_description = /** @type {(inputs: Effects_Picker_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите эффект для запуска.`)
};

export const effects_picker_title = /** @type {(inputs: Effects_Picker_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать эффект`)
};

export const effects_run = /** @type {(inputs: Effects_RunInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустить эффект`)
};

export const effects_run_description = /** @type {(inputs: Effects_Run_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройство, группу или комнату для запуска этого эффекта.`)
};

export const effects_run_zigbee = /** @type {(inputs: Effects_Run_ZigbeeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запуск эффекта устройства`)
};

export const effects_search = /** @type {(inputs: Effects_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск эффектов…`)
};

export const effects_select = /** @type {(inputs: Effects_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать ${i?.name}`)
};

export const effects_select_effect = /** @type {(inputs: Effects_Select_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать эффект`)
};

export const effects_source = /** @type {(inputs: Effects_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источник`)
};

export const effects_start_failed = /** @type {(inputs: Effects_Start_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось запустить эффект.`)
};

export const effects_started_partial = /** @type {(inputs: Effects_Started_PartialInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Эффект запущен на ${i?.confirmed} из ${i?.total} устройств`)
};

export const effects_stop_failed = /** @type {(inputs: Effects_Stop_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось остановить эффект.`)
};

export const effects_stop_named = /** @type {(inputs: Effects_Stop_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Остановить ${i?.name}`)
};

export const effects_summary = /** @type {(inputs: Effects_SummaryInputs) => LocalizedString} */ (i) => {const tracksPlural = registry.plural("ru", i?.tracks, {});
	const clipsPlural = registry.plural("ru", i?.clips, {});
	if (tracksPlural === "one" && clipsPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожка · ${i?.clips} клип`);
	if (tracksPlural === "few" && clipsPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клип`);
	if (tracksPlural === "many" && clipsPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожек · ${i?.clips} клип`);
	if (clipsPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клип`);
	if (tracksPlural === "one" && clipsPlural === "few") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожка · ${i?.clips} клипа`);
	if (tracksPlural === "few" && clipsPlural === "few") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клипа`);
	if (tracksPlural === "many" && clipsPlural === "few") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожек · ${i?.clips} клипа`);
	if (clipsPlural === "few") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клипа`);
	if (tracksPlural === "one" && clipsPlural === "many") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожка · ${i?.clips} клипов`);
	if (tracksPlural === "few" && clipsPlural === "many") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клипов`);
	if (tracksPlural === "many" && clipsPlural === "many") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожек · ${i?.clips} клипов`);
	if (clipsPlural === "many") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клипов`);
	if (tracksPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожка · ${i?.clips} клипа`);
	if (tracksPlural === "few") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клипа`);
	if (tracksPlural === "many") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожек · ${i?.clips} клипа`);
	return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} дорожки · ${i?.clips} клипа`)
	
};

export const effects_support_confirmed = /** @type {(inputs: Effects_Support_ConfirmedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтверждено`)
};

export const effects_support_unsupported = /** @type {(inputs: Effects_Support_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не поддерживается`)
};

export const effects_support_untested = /** @type {(inputs: Effects_Support_UntestedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не проверено`)
};

export const effects_supported_count = /** @type {(inputs: Effects_Supported_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Поддерживается: ${i?.count}`)
};

export const effects_target_unsupported = /** @type {(inputs: Effects_Target_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект не поддерживается для выбранного объекта.`)
};

export const effects_timeline = /** @type {(inputs: Effects_TimelineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Шкала времени`)
};

export const effects_timeline_description = /** @type {(inputs: Effects_Timeline_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Задайте последовательность изменений света и время каждого шага.`)
};

export const effects_title = /** @type {(inputs: Effects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффекты`)
};

export const effects_unconfirmed_count = /** @type {(inputs: Effects_Unconfirmed_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Не подтвердили: ${i?.count}`)
};

export const effects_unsupported_count = /** @type {(inputs: Effects_Unsupported_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} без поддержки`)
};

export const effects_view_all = /** @type {(inputs: Effects_View_AllInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Показать все (${i?.count})`)
};

export const effects_zigbee_effect = /** @type {(inputs: Effects_Zigbee_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект устройства`)
};

export const effects_zigbee_group = /** @type {(inputs: Effects_Zigbee_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффекты устройства`)
};

export const entity_actions = /** @type {(inputs: Entity_ActionsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Действия для ${i?.name}`)
};

export const entity_tag_rooms = /** @type {(inputs: Entity_Tag_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назначить комнаты`)
};

export const error_authentication_failed = /** @type {(inputs: Error_Authentication_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя пользователя или пароль неверны.`)
};

export const error_bad_request = /** @type {(inputs: Error_Bad_RequestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запрос недействителен.`)
};

export const error_conflict = /** @type {(inputs: Error_ConflictInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Это изменение противоречит существующим данным.`)
};

export const error_go_back = /** @type {(inputs: Error_Go_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назад`)
};

export const error_invalid_bootstrap_token = /** @type {(inputs: Error_Invalid_Bootstrap_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Токен начальной загрузки недействителен.`)
};

export const error_not_found = /** @type {(inputs: Error_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запрошенный элемент не найден.`)
};

export const error_not_found_detail = /** @type {(inputs: Error_Not_Found_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эта страница не существует. Возможно, она была удалена или ссылка неверна.`)
};

export const error_not_found_title = /** @type {(inputs: Error_Not_Found_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не найдено`)
};

export const error_page_detail = /** @type {(inputs: Error_Page_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить страницу. Попробуйте ещё раз или вернитесь к панели управления.`)
};

export const error_page_title = /** @type {(inputs: Error_Page_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Что-то пошло не так`)
};

export const error_password_change_required = /** @type {(inputs: Error_Password_Change_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прежде чем продолжить, установите новый пароль.`)
};

export const error_rate_limited = /** @type {(inputs: Error_Rate_LimitedInputs) => LocalizedString} */ (i) => {const secondsPlural = registry.plural("ru", i?.seconds, {});
	if (secondsPlural === "one") return /** @type {LocalizedString} */ (`Слишком много попыток. Повторите через ${i?.seconds} секунду.`);
	if (secondsPlural === "few") return /** @type {LocalizedString} */ (`Слишком много попыток. Повторите через ${i?.seconds} секунды.`);
	if (secondsPlural === "many") return /** @type {LocalizedString} */ (`Слишком много попыток. Повторите через ${i?.seconds} секунд.`);
	return /** @type {LocalizedString} */ (`Слишком много попыток. Повторите через ${i?.seconds} секунды.`)
	
};

export const error_unauthenticated = /** @type {(inputs: Error_UnauthenticatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пожалуйста, войдите, чтобы продолжить.`)
};

export const error_validation = /** @type {(inputs: Error_ValidationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверьте введённые значения и повторите попытку.`)
};

export const field_action = /** @type {(inputs: Field_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действие`)
};

export const field_availability = /** @type {(inputs: Field_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доступность`)
};

export const field_battery = /** @type {(inputs: Field_BatteryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Батарея`)
};

export const field_breakdown = /** @type {(inputs: Field_BreakdownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состав`)
};

export const field_brightness = /** @type {(inputs: Field_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Яркость`)
};

export const field_color = /** @type {(inputs: Field_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвет`)
};

export const field_color_temperature = /** @type {(inputs: Field_Color_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цветовая температура`)
};

export const field_contact = /** @type {(inputs: Field_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Контакт`)
};

export const field_created_by = /** @type {(inputs: Field_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автор`)
};

export const field_current = /** @type {(inputs: Field_CurrentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сила тока`)
};

export const field_device = /** @type {(inputs: Field_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const field_device_posture = /** @type {(inputs: Field_Device_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Положение устройства`)
};

export const field_device_uptime = /** @type {(inputs: Field_Device_UptimeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Время работы`)
};

export const field_disabled = /** @type {(inputs: Field_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключено`)
};

export const field_effect = /** @type {(inputs: Field_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект`)
};

export const field_empty = /** @type {(inputs: Field_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пусто`)
};

export const field_enabled = /** @type {(inputs: Field_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено`)
};

export const field_energy = /** @type {(inputs: Field_EnergyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Энергия`)
};

export const field_fan_mode = /** @type {(inputs: Field_Fan_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Режим вентилятора`)
};

export const field_humidity = /** @type {(inputs: Field_HumidityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Влажность`)
};

export const field_humidity_calibration = /** @type {(inputs: Field_Humidity_CalibrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Калибровка влажности`)
};

export const field_hvac_mode = /** @type {(inputs: Field_Hvac_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Режим климата`)
};

export const field_illuminance = /** @type {(inputs: Field_IlluminanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Освещённость`)
};

export const field_last_poll = /** @type {(inputs: Field_Last_PollInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний успешный опрос`)
};

export const field_last_seen = /** @type {(inputs: Field_Last_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последняя активность`)
};

export const field_link_quality = /** @type {(inputs: Field_Link_QualityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Качество связи`)
};

export const field_managed_by = /** @type {(inputs: Field_Managed_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управляется`)
};

export const field_members = /** @type {(inputs: Field_MembersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Участники`)
};

export const field_missed_polls = /** @type {(inputs: Field_Missed_PollsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пропущенные опросы подряд`)
};

export const field_name = /** @type {(inputs: Field_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const field_new = /** @type {(inputs: Field_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новый`)
};

export const field_occupancy = /** @type {(inputs: Field_OccupancyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Движение`)
};

export const field_on = /** @type {(inputs: Field_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Питание`)
};

export const field_orientation = /** @type {(inputs: Field_OrientationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ориентация`)
};

export const field_power = /** @type {(inputs: Field_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Питание`)
};

export const field_power_on_behavior = /** @type {(inputs: Field_Power_On_BehaviorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поведение при включении`)
};

export const field_presence = /** @type {(inputs: Field_PresenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Присутствие`)
};

export const field_pressure = /** @type {(inputs: Field_PressureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Давление`)
};

export const field_rooms_groups = /** @type {(inputs: Field_Rooms_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты и группы`)
};

export const field_source = /** @type {(inputs: Field_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источник`)
};

export const field_state = /** @type {(inputs: Field_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

export const field_swing = /** @type {(inputs: Field_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Качание`)
};

export const field_target_temperature = /** @type {(inputs: Field_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заданная температура`)
};

export const field_temperature = /** @type {(inputs: Field_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Температура`)
};

export const field_temperature_calibration = /** @type {(inputs: Field_Temperature_CalibrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Калибровка температуры`)
};

export const field_transition = /** @type {(inputs: Field_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переход`)
};

export const field_type = /** @type {(inputs: Field_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const field_voltage = /** @type {(inputs: Field_VoltageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Напряжение`)
};

export const field_wifi_signal = /** @type {(inputs: Field_Wifi_SignalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сигнал Wi-Fi`)
};

export const group_add = /** @type {(inputs: Group_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить в группу`)
};

export const group_add_description = /** @type {(inputs: Group_Add_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите одно или несколько устройств, групп или комнат, чтобы добавить их в эту группу.`)
};

export const group_add_generic = /** @type {(inputs: Group_Add_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить участников`)
};

export const group_add_named = /** @type {(inputs: Group_Add_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавить участников в ${i?.name}`)
};

export const group_add_search_description = /** @type {(inputs: Group_Add_Search_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Найдите устройства, группы или комнаты для добавления.`)
};

export const group_create = /** @type {(inputs: Group_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать группу`)
};

export const group_create_description = /** @type {(inputs: Group_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назовите новую группу. Участников можно добавить позже.`)
};

export const group_create_failed = /** @type {(inputs: Group_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать группу.`)
};

export const group_create_first = /** @type {(inputs: Group_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать первую группу`)
};

export const group_create_more = /** @type {(inputs: Group_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать ещё`)
};

export const group_creating = /** @type {(inputs: Group_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание…`)
};

export const group_delete = /** @type {(inputs: Group_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить группу`)
};

export const group_delete_description = /** @type {(inputs: Group_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Это действие невозможно отменить.`)
};

export const group_delete_failed = /** @type {(inputs: Group_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить группу.`)
};

export const group_delete_many_description = /** @type {(inputs: Group_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбранные группы и сведения об их составе будут удалены без возможности восстановления.`)
};

export const group_delete_many_failed = /** @type {(inputs: Group_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить группы.`)
};

export const group_delete_many_title = /** @type {(inputs: Group_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} группу?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} группы?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} групп?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} группы?`)
	
};

export const group_delete_named = /** @type {(inputs: Group_Delete_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»?`)
};

export const group_edit = /** @type {(inputs: Group_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить группу`)
};

export const group_generic = /** @type {(inputs: Group_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Группа`)
};

export const group_managed_zigbee = /** @type {(inputs: Group_Managed_ZigbeeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управляется Zigbee2MQTT`)
};

export const group_member_add = /** @type {(inputs: Group_Member_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить участника`)
};

export const group_members_empty = /** @type {(inputs: Group_Members_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет участников`)
};

export const group_members_none = /** @type {(inputs: Group_Members_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет участников`)
};

export const group_name = /** @type {(inputs: Group_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название группы`)
};

export const group_no_match = /** @type {(inputs: Group_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ни одна группа не соответствует вашим фильтрам.`)
};

export const group_none = /** @type {(inputs: Group_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет групп`)
};

export const group_rename_failed = /** @type {(inputs: Group_Rename_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось переименовать группу.`)
};

export const group_save_failed = /** @type {(inputs: Group_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить группу.`)
};

export const group_search = /** @type {(inputs: Group_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск групп…`)
};

export const group_tags = /** @type {(inputs: Group_TagsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Теги`)
};

export const group_tags_about = /** @type {(inputs: Group_Tags_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О групповых тегах`)
};

export const group_tags_help = /** @type {(inputs: Group_Tags_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Теги определяют, как эта группа будет отображаться на информационной панели.`)
};

export const guest_login_failed = /** @type {(inputs: Guest_Login_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активный гость с таким именем не найден.`)
};

export const guest_logout = /** @type {(inputs: Guest_LogoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выйти`)
};

export const guest_mode_guest = /** @type {(inputs: Guest_Mode_GuestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гость`)
};

export const guest_mode_user = /** @type {(inputs: Guest_Mode_UserInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пользователь`)
};

export const guest_name = /** @type {(inputs: Guest_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const guest_sign_in_title = /** @type {(inputs: Guest_Sign_In_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гостевой вход`)
};

export const guest_unavailable = /** @type {(inputs: Guest_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срок гостевого доступа истёк или доступ был удалён.`)
};

export const guests_add = /** @type {(inputs: Guests_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить гостя`)
};

export const guests_add_short = /** @type {(inputs: Guests_Add_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гость`)
};

export const guests_copy_sign_in_link = /** @type {(inputs: Guests_Copy_Sign_In_LinkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопировать ссылку для входа`)
};

export const guests_create_description = /** @type {(inputs: Guests_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гости входят по имени и могут пользоваться только панелью управления.`)
};

export const guests_create_failed = /** @type {(inputs: Guests_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось добавить гостя.`)
};

export const guests_custom = /** @type {(inputs: Guests_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Другой`)
};

export const guests_custom_duration = /** @type {(inputs: Guests_Custom_DurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжительность`)
};

export const guests_days = /** @type {(inputs: Guests_DaysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дни`)
};

export const guests_delete_description = /** @type {(inputs: Guests_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Немедленно прекратить гостевой доступ для ${i?.name}?`)
};

export const guests_delete_failed = /** @type {(inputs: Guests_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить гостя.`)
};

export const guests_delete_title = /** @type {(inputs: Guests_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить гостя`)
};

export const guests_deleted = /** @type {(inputs: Guests_DeletedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Гость ${i?.name} удалён`)
};

export const guests_duration = /** @type {(inputs: Guests_DurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срок доступа`)
};

export const guests_expires = /** @type {(inputs: Guests_ExpiresInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Доступ закончится ${i?.time}`)
};

export const guests_extend = /** @type {(inputs: Guests_ExtendInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продлить доступ`)
};

export const guests_extend_description = /** @type {(inputs: Guests_Extend_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавить время к текущему сроку доступа гостя ${i?.name}.`)
};

export const guests_extend_failed = /** @type {(inputs: Guests_Extend_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось продлить гостевой доступ.`)
};

export const guests_extend_maximum = /** @type {(inputs: Guests_Extend_MaximumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срок доступа не может превышать 7 дней с момента создания гостя.`)
};

export const guests_extended = /** @type {(inputs: Guests_ExtendedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Доступ гостя ${i?.name} продлён`)
};

export const guests_four_hours = /** @type {(inputs: Guests_Four_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`4 часа`)
};

export const guests_hours = /** @type {(inputs: Guests_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Часы`)
};

export const guests_one_day = /** @type {(inputs: Guests_One_DayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1 день`)
};

export const guests_one_hour = /** @type {(inputs: Guests_One_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1 час`)
};

export const guests_sign_in_link_copy_failed = /** @type {(inputs: Guests_Sign_In_Link_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось скопировать ссылку для входа.`)
};

export const guests_type = /** @type {(inputs: Guests_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гость`)
};

export const history_all_hidden = /** @type {(inputs: History_All_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все ряды данных скрыты. Включите хотя бы один ниже.`)
};

export const history_dismiss_reading = /** @type {(inputs: History_Dismiss_ReadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скрыть показание`)
};

export const history_end = /** @type {(inputs: History_EndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Больше записей нет`)
};

export const history_last_hours = /** @type {(inputs: History_Last_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`За последние ${i?.count} час`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`За последние ${i?.count} часа`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`За последние ${i?.count} часов`);
	return /** @type {LocalizedString} */ (`За последние ${i?.count} часа`)
	
};

export const history_load_failed = /** @type {(inputs: History_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить историю.`)
};

export const history_loading_more = /** @type {(inputs: History_Loading_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка…`)
};

export const history_no_samples = /** @type {(inputs: History_No_SamplesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В выбранном диапазоне нет данных.`)
};

export const history_resolution = /** @type {(inputs: History_ResolutionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интервал`)
};

export const history_resolution_auto = /** @type {(inputs: History_Resolution_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Авто`)
};

export const history_resolution_days = /** @type {(inputs: History_Resolution_DaysInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} день`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} дня`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} дней`);
	return /** @type {LocalizedString} */ (`${i?.count} дня`)
	
};

export const history_resolution_hours = /** @type {(inputs: History_Resolution_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} час`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} часа`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} часов`);
	return /** @type {LocalizedString} */ (`${i?.count} часа`)
	
};

export const history_resolution_minutes = /** @type {(inputs: History_Resolution_MinutesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} минута`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} минуты`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} минут`);
	return /** @type {LocalizedString} */ (`${i?.count} минуты`)
	
};

export const history_unknown_before_first = /** @type {(inputs: History_Unknown_Before_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неизвестно до первого записанного состояния`)
};

export const history_view_more = /** @type {(inputs: History_View_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дополнительная информация`)
};

export const icon_change = /** @type {(inputs: Icon_ChangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить значок`)
};

export const icon_change_failed = /** @type {(inputs: Icon_Change_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось изменить значок.`)
};

export const icon_clear = /** @type {(inputs: Icon_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить значок`)
};

export const icon_none = /** @type {(inputs: Icon_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Значки не найдены.`)
};

export const icon_search = /** @type {(inputs: Icon_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск иконок...`)
};

export const integration_how_to_connect = /** @type {(inputs: Integration_How_To_ConnectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Как подключить`)
};

export const integration_managed_credential = /** @type {(inputs: Integration_Managed_CredentialInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Из переменной окружения`)
};

export const integration_sync_devices = /** @type {(inputs: Integration_Sync_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Синхронизировать устройства`)
};

export const integrations_add = /** @type {(inputs: Integrations_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить интеграцию`)
};

export const integrations_add_description = /** @type {(inputs: Integrations_Add_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите интеграцию для настройки.`)
};

export const integrations_add_short = /** @type {(inputs: Integrations_Add_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить`)
};

export const integrations_configure = /** @type {(inputs: Integrations_ConfigureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настроить`)
};

export const integrations_delete = /** @type {(inputs: Integrations_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить интеграцию`)
};

export const integrations_delete_claude = /** @type {(inputs: Integrations_Delete_ClaudeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Если удалить Claude, Ассистент исчезнет из меню.`)
};

export const integrations_delete_dreame = /** @type {(inputs: Integrations_Delete_DreameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive перестанет синхронизировать пылесосы и карты Dreame.`)
};

export const integrations_delete_failed = /** @type {(inputs: Integrations_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить интеграцию.`)
};

export const integrations_delete_generic = /** @type {(inputs: Integrations_Delete_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive отключится от этой интеграции.`)
};

export const integrations_delete_keep_devices = /** @type {(inputs: Integrations_Delete_Keep_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive отключит устройства и сохранит их историю.`)
};

export const integrations_delete_lifx = /** @type {(inputs: Integrations_Delete_LifxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вы не сможете управлять лампами LIFX в Hive.`)
};

export const integrations_delete_remove_devices = /** @type {(inputs: Integrations_Delete_Remove_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive также удалит настройки и историю этих устройств.`)
};

export const integrations_delete_title = /** @type {(inputs: Integrations_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить интеграцию`)
};

export const integrations_delete_tuya = /** @type {(inputs: Integrations_Delete_TuyaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive потеряет доступ к устройствам Tuya.`)
};

export const integrations_delete_zigbee2mqtt = /** @type {(inputs: Integrations_Delete_Zigbee2mqttInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive перестанет получать обновления от Zigbee2MQTT.`)
};

export const integrations_description_dreame = /** @type {(inputs: Integrations_Description_DreameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Роботы-пылесосы через Dreamehome`)
};

export const integrations_description_generic = /** @type {(inputs: Integrations_Description_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Адаптер устройств`)
};

export const integrations_description_tuya = /** @type {(inputs: Integrations_Description_TuyaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управляйте устройствами Tuya по локальной сети.`)
};

export const integrations_description_zigbee2mqtt = /** @type {(inputs: Integrations_Description_Zigbee2mqttInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройства Zigbee через мост MQTT`)
};

export const integrations_empty = /** @type {(inputs: Integrations_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет интеграций`)
};

export const integrations_no_match = /** @type {(inputs: Integrations_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет интеграций, соответствующих поиску.`)
};

export const integrations_none_available = /** @type {(inputs: Integrations_None_AvailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все доступные интеграции уже добавлены.`)
};

export const integrations_search = /** @type {(inputs: Integrations_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск интеграций…`)
};

export const integrations_status_connected = /** @type {(inputs: Integrations_Status_ConnectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключено`)
};

export const integrations_status_disabled = /** @type {(inputs: Integrations_Status_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключено`)
};

export const inventory_add = /** @type {(inputs: Inventory_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить в Hive`)
};

export const inventory_caps = /** @type {(inputs: Inventory_CapsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Возможности в Hive`)
};

export const inventory_details = /** @type {(inputs: Inventory_DetailsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сведения об устройстве ${i?.name}`)
};

export const inventory_empty = /** @type {(inputs: Inventory_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройства не найдены`)
};

export const inventory_in = /** @type {(inputs: Inventory_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В Hive`)
};

export const inventory_out = /** @type {(inputs: Inventory_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вне Hive`)
};

export const inventory_refresh = /** @type {(inputs: Inventory_RefreshInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновить устройства`)
};

export const inventory_save_failed = /** @type {(inputs: Inventory_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить настройки. Повторите попытку.`)
};

export const inventory_sync_failed = /** @type {(inputs: Inventory_Sync_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось синхронизировать устройства. Повторите попытку.`)
};

export const language_english = /** @type {(inputs: Language_EnglishInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Английский`)
};

export const language_russian = /** @type {(inputs: Language_RussianInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Русский`)
};

export const language_swedish = /** @type {(inputs: Language_SwedishInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Шведский`)
};

export const lifx_addresses = /** @type {(inputs: Lifx_AddressesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Локальные IPv4-адреса через запятую (необязательно)`)
};

export const lifx_connect_missing = /** @type {(inputs: Lifx_Connect_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Если лампа не найдена, укажите её локальный IPv4-адрес и снова сохраните настройки.`)
};

export const lifx_connect_network = /** @type {(inputs: Lifx_Connect_NetworkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подключите лампы к той же сети, что и Hive.`)
};

export const lifx_connect_save = /** @type {(inputs: Lifx_Connect_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включите LIFX и сохраните настройки для автоматического поиска ламп.`)
};

export const lifx_description = /** @type {(inputs: Lifx_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск и управление лампами LIFX в локальной сети.`)
};

export const lifx_name = /** @type {(inputs: Lifx_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`LIFX`)
};

export const logs_live = /** @type {(inputs: Logs_LiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В реальном времени`)
};

export const logs_paused = /** @type {(inputs: Logs_PausedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Приостановлено`)
};

export const logs_search = /** @type {(inputs: Logs_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск в журнале…`)
};

export const maintenance_battery_action = /** @type {(inputs: Maintenance_Battery_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменить или зарядить батарею`)
};

export const maintenance_battery_detail = /** @type {(inputs: Maintenance_Battery_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: заряд ${i?.value}%`)
};

export const maintenance_cleaning_detail = /** @type {(inputs: Maintenance_Cleaning_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} · осталось ${i?.value}%`)
};

export const maintenance_completion_failed = /** @type {(inputs: Maintenance_Completion_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось выполнить часть задач. Проверьте оставшиеся задачи.`)
};

export const maintenance_correct_posture = /** @type {(inputs: Maintenance_Correct_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Правильное размещение датчика`)
};

export const maintenance_empty = /** @type {(inputs: Maintenance_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обслуживание не требуется`)
};

export const maintenance_filter_device = /** @type {(inputs: Maintenance_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const maintenance_filter_device_type = /** @type {(inputs: Maintenance_Filter_Device_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип устройства`)
};

export const maintenance_filter_kind = /** @type {(inputs: Maintenance_Filter_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип обслуживания`)
};

export const maintenance_filter_status = /** @type {(inputs: Maintenance_Filter_StatusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Статус`)
};

export const maintenance_firmware_action = /** @type {(inputs: Maintenance_Firmware_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновить через Zigbee2MQTT`)
};

export const maintenance_firmware_detail = /** @type {(inputs: Maintenance_Firmware_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Для ${i?.name} доступна прошивка ${i?.version}`)
};

export const maintenance_free_storage = /** @type {(inputs: Maintenance_Free_StorageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Освободить место`)
};

export const maintenance_group_batteries = /** @type {(inputs: Maintenance_Group_BatteriesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменить батареи`)
};

export const maintenance_group_cleaning = /** @type {(inputs: Maintenance_Group_CleaningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обслуживание пылесоса`)
};

export const maintenance_group_posture = /** @type {(inputs: Maintenance_Group_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Исправить положение датчиков`)
};

export const maintenance_group_system = /** @type {(inputs: Maintenance_Group_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Техническое обслуживание системы`)
};

export const maintenance_group_updates = /** @type {(inputs: Maintenance_Group_UpdatesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновления`)
};

export const maintenance_loading = /** @type {(inputs: Maintenance_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка задач обслуживания…`)
};

export const maintenance_mark_all_done = /** @type {(inputs: Maintenance_Mark_All_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Всё завершено`)
};

export const maintenance_mark_done = /** @type {(inputs: Maintenance_Mark_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершено`)
};

export const maintenance_no_match = /** @type {(inputs: Maintenance_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет задач обслуживания, соответствующих поиску.`)
};

export const maintenance_open = /** @type {(inputs: Maintenance_OpenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Открыть`)
};

export const maintenance_posture_action = /** @type {(inputs: Maintenance_Posture_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Исправить положение датчика`)
};

export const maintenance_posture_detail = /** @type {(inputs: Maintenance_Posture_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: неправильное положение устройства`)
};

export const maintenance_replace_battery = /** @type {(inputs: Maintenance_Replace_BatteryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Замените батарею`)
};

export const maintenance_search = /** @type {(inputs: Maintenance_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск задач обслуживания…`)
};

export const maintenance_status_disabled = /** @type {(inputs: Maintenance_Status_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключено`)
};

export const maintenance_status_offline = /** @type {(inputs: Maintenance_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оффлайн`)
};

export const maintenance_status_online = /** @type {(inputs: Maintenance_Status_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Онлайн`)
};

export const maintenance_status_system = /** @type {(inputs: Maintenance_Status_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Система`)
};

export const maintenance_storage_detail = /** @type {(inputs: Maintenance_Storage_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.path}: свободно ${i?.value}%`)
};

export const maintenance_type_color = /** @type {(inputs: Maintenance_Type_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвет`)
};

export const maintenance_type_firmware = /** @type {(inputs: Maintenance_Type_FirmwareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прошивка`)
};

export const maintenance_type_posture = /** @type {(inputs: Maintenance_Type_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Положение`)
};

export const maintenance_type_storage = /** @type {(inputs: Maintenance_Type_StorageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Хранилище`)
};

export const maintenance_upgrade_firmware = /** @type {(inputs: Maintenance_Upgrade_FirmwareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновить прошивку`)
};

export const maintenance_view_device = /** @type {(inputs: Maintenance_View_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Открыть устройство`)
};

export const map_add_selection = /** @type {(inputs: Map_Add_SelectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить к выделению`)
};

export const map_add_selection_hint = /** @type {(inputs: Map_Add_Selection_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить к выделению (или зажать Shift)`)
};

export const map_add_selection_stop = /** @type {(inputs: Map_Add_Selection_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершить добавление к выделению`)
};

export const map_attached = /** @type {(inputs: Map_AttachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Привязано`)
};

export const map_blocks_light = /** @type {(inputs: Map_Blocks_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Блокирует свет`)
};

export const map_brush_custom = /** @type {(inputs: Map_Brush_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Собственное значение кисти`)
};

export const map_brush_larger = /** @type {(inputs: Map_Brush_LargerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Большая кисть`)
};

export const map_brush_none = /** @type {(inputs: Map_Brush_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кисть не выбрана`)
};

export const map_brush_paints = /** @type {(inputs: Map_Brush_PaintsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Кисть задаёт ${i?.value}`)
};

export const map_brush_smaller = /** @type {(inputs: Map_Brush_SmallerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Меньшая кисть`)
};

export const map_brush_turns_off = /** @type {(inputs: Map_Brush_Turns_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кисть выключает свет`)
};

export const map_brush_turns_on = /** @type {(inputs: Map_Brush_Turns_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кисть включает свет`)
};

export const map_clear_measurements_as_you_go = /** @type {(inputs: Map_Clear_Measurements_As_You_GoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалять их по ходу работы`)
};

export const map_conflict_confirm = /** @type {(inputs: Map_Conflict_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить и поставить`)
};

export const map_conflict_description = /** @type {(inputs: Map_Conflict_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} перекрывает эти объекты. Они будут убраны с карты; остальные данные не изменятся.`)
};

export const map_conflict_markers = /** @type {(inputs: Map_Conflict_MarkersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эти маркеры будут удалены с плана:`)
};

export const map_conflict_title = /** @type {(inputs: Map_Conflict_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уже на карте`)
};

export const map_copy_selected_walls = /** @type {(inputs: Map_Copy_Selected_WallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать выбранные стены`)
};

export const map_default_name = /** @type {(inputs: Map_Default_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дом`)
};

export const map_delete_room = /** @type {(inputs: Map_Delete_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить комнату`)
};

export const map_detach_sensor = /** @type {(inputs: Map_Detach_SensorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отсоединить датчик`)
};

export const map_detach_sensor_first = /** @type {(inputs: Map_Detach_Sensor_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отсоедините датчик перед заменой или снятием этой двери.`)
};

export const map_detached_rooms = /** @type {(inputs: Map_Detached_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отдельные комнаты`)
};

export const map_device_count = /** @type {(inputs: Map_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} устройство`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} устройства`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} устройств`);
	return /** @type {LocalizedString} */ (`${i?.count} устройства`)
	
};

export const map_devices_placed = /** @type {(inputs: Map_Devices_PlacedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Размещено устройств: ${i?.placed} из ${i?.total}`)
};

export const map_discard = /** @type {(inputs: Map_DiscardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не сохранять`)
};

export const map_discard_description = /** @type {(inputs: Map_Discard_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Несохранённые изменения плана будут потеряны.`)
};

export const map_discard_detached_room = /** @type {(inputs: Map_Discard_Detached_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить отдельную комнату`)
};

export const map_discard_title = /** @type {(inputs: Map_Discard_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отменить изменения?`)
};

export const map_door_sensor_conflict = /** @type {(inputs: Map_Door_Sensor_ConflictInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В двери уже есть датчик`)
};

export const map_drag_device_group = /** @type {(inputs: Map_Drag_Device_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перетащите устройство или группу на план.`)
};

export const map_duplicate = /** @type {(inputs: Map_DuplicateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дублировать`)
};

export const map_editor_label = /** @type {(inputs: Map_Editor_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактор плана этажа`)
};

export const map_empty = /** @type {(inputs: Map_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Плана пока нет.`)
};

export const map_empty_help = /** @type {(inputs: Map_Empty_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите инструмент «Стена» и нажмите, чтобы начать рисовать.`)
};

export const map_error_apply_scene = /** @type {(inputs: Map_Error_Apply_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось применить сцену.`)
};

export const map_error_display_color = /** @type {(inputs: Map_Error_Display_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить цвет дисплея.`)
};

export const map_error_save = /** @type {(inputs: Map_Error_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить план.`)
};

export const map_error_stop_scene = /** @type {(inputs: Map_Error_Stop_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось остановить сцену.`)
};

export const map_flip_hinge = /** @type {(inputs: Map_Flip_HingeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перенести петли`)
};

export const map_flip_swing = /** @type {(inputs: Map_Flip_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перевернуть поворотную сторону`)
};

export const map_frame_plan = /** @type {(inputs: Map_Frame_PlanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать план целиком`)
};

export const map_furniture = /** @type {(inputs: Map_FurnitureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мебель`)
};

export const map_furniture_armchair = /** @type {(inputs: Map_Furniture_ArmchairInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кресло`)
};

export const map_furniture_bathtub = /** @type {(inputs: Map_Furniture_BathtubInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ванна`)
};

export const map_furniture_bed_double = /** @type {(inputs: Map_Furniture_Bed_DoubleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Двуспальная кровать`)
};

export const map_furniture_bed_medium = /** @type {(inputs: Map_Furniture_Bed_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Маленькая двуспальная кровать`)
};

export const map_furniture_bed_single = /** @type {(inputs: Map_Furniture_Bed_SingleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Односпальная кровать`)
};

export const map_furniture_box = /** @type {(inputs: Map_Furniture_BoxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Коробка`)
};

export const map_furniture_description = /** @type {(inputs: Map_Furniture_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перетащите объект на план. Он появится в натуральном размере.`)
};

export const map_furniture_ellipse = /** @type {(inputs: Map_Furniture_EllipseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эллипс`)
};

export const map_furniture_group_beds = /** @type {(inputs: Map_Furniture_Group_BedsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кровати`)
};

export const map_furniture_group_fixtures = /** @type {(inputs: Map_Furniture_Group_FixturesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Светильники`)
};

export const map_furniture_group_shapes = /** @type {(inputs: Map_Furniture_Group_ShapesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Формы`)
};

export const map_furniture_group_sofas = /** @type {(inputs: Map_Furniture_Group_SofasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диваны`)
};

export const map_furniture_sink = /** @type {(inputs: Map_Furniture_SinkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Раковина`)
};

export const map_furniture_sofa = /** @type {(inputs: Map_Furniture_SofaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диван`)
};

export const map_furniture_sofa_center = /** @type {(inputs: Map_Furniture_Sofa_CenterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диван центральный`)
};

export const map_furniture_sofa_corner = /** @type {(inputs: Map_Furniture_Sofa_CornerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диван угловой`)
};

export const map_furniture_sofa_side = /** @type {(inputs: Map_Furniture_Sofa_SideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сторона дивана`)
};

export const map_furniture_toilet = /** @type {(inputs: Map_Furniture_ToiletInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Туалет`)
};

export const map_go_to_device = /** @type {(inputs: Map_Go_To_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перейти к устройству`)
};

export const map_go_to_group = /** @type {(inputs: Map_Go_To_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перейти в группу`)
};

export const map_hide_cleaning_trails = /** @type {(inputs: Map_Hide_Cleaning_TrailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скрыть маршруты уборки`)
};

export const map_hide_neighbour_links = /** @type {(inputs: Map_Hide_Neighbour_LinksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скрыть связи с соседями`)
};

export const map_hide_provider_mesh = /** @type {(inputs: Map_Hide_Provider_MeshInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Скрыть сеть ${i?.provider}`)
};

export const map_inside_piece = /** @type {(inputs: Map_Inside_PieceInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} находится внутри этого объекта`)
};

export const map_keep_corners_square = /** @type {(inputs: Map_Keep_Corners_SquareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранять прямые углы`)
};

export const map_keep_measurements = /** @type {(inputs: Map_Keep_MeasurementsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оставлять размеры на плане`)
};

export const map_lets_light_through = /** @type {(inputs: Map_Lets_Light_ThroughInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пропускает свет`)
};

export const map_link_room = /** @type {(inputs: Map_Link_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связать комнату Hive`)
};

export const map_link_room_description = /** @type {(inputs: Map_Link_Room_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перетащите комнату на план или выберите её, чтобы добавить связанную комнату.`)
};

export const map_link_room_short = /** @type {(inputs: Map_Link_Room_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связать комнату`)
};

export const map_linked = /** @type {(inputs: Map_LinkedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связано`)
};

export const map_lock_room = /** @type {(inputs: Map_Lock_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокировать комнату`)
};

export const map_mesh_scanned = /** @type {(inputs: Map_Mesh_ScannedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сетка отсканирована ${i?.time}`)
};

export const map_move_corners_freely = /** @type {(inputs: Map_Move_Corners_FreelyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Свободно перемещать углы`)
};

export const map_named_and_more = /** @type {(inputs: Map_Named_And_MoreInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} и ещё ${i?.count}`)
};

export const map_no_devices_room = /** @type {(inputs: Map_No_Devices_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В этой комнате нет устройств.`)
};

export const map_nothing_copied = /** @type {(inputs: Map_Nothing_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ещё ничего не скопировано`)
};

export const map_open_device = /** @type {(inputs: Map_Open_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Открыть устройство`)
};

export const map_paint_brush = /** @type {(inputs: Map_Paint_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кисть`)
};

export const map_paint_color = /** @type {(inputs: Map_Paint_ColorInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Цвет кисти: ${i?.value}`)
};

export const map_paint_lights_off = /** @type {(inputs: Map_Paint_Lights_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выключать свет кистью`)
};

export const map_paint_lights_on = /** @type {(inputs: Map_Paint_Lights_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включать свет кистью`)
};

export const map_paint_temperature = /** @type {(inputs: Map_Paint_TemperatureInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Цветовая температура кисти: ${i?.value} миред`)
};

export const map_paste_copied_walls = /** @type {(inputs: Map_Paste_Copied_WallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставить скопированные стены`)
};

export const map_placed = /** @type {(inputs: Map_PlacedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Размещено`)
};

export const map_redo = /** @type {(inputs: Map_RedoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повторить`)
};

export const map_remove_attach = /** @type {(inputs: Map_Remove_AttachInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить и прикрепить`)
};

export const map_remove_from_map = /** @type {(inputs: Map_Remove_From_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить с карты`)
};

export const map_remove_from_plan = /** @type {(inputs: Map_Remove_From_PlanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить из плана`)
};

export const map_remove_opening = /** @type {(inputs: Map_Remove_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить проём`)
};

export const map_rename = /** @type {(inputs: Map_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переименовать`)
};

export const map_replace_attach = /** @type {(inputs: Map_Replace_AttachInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменить и прикрепить`)
};

export const map_room_fallback = /** @type {(inputs: Map_Room_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната`)
};

export const map_room_label_placeholder = /** @type {(inputs: Map_Room_Label_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название комнаты`)
};

export const map_rooms = /** @type {(inputs: Map_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const map_select_walls_to_copy = /** @type {(inputs: Map_Select_Walls_To_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать стены для копирования`)
};

export const map_sensor_conflict_description = /** @type {(inputs: Map_Sensor_Conflict_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прикрепление датчика удалит конфликтующий маркер с карты.`)
};

export const map_set_display_color = /** @type {(inputs: Map_Set_Display_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установить цвет дисплея`)
};

export const map_show_cleaning_trails = /** @type {(inputs: Map_Show_Cleaning_TrailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать маршруты уборки`)
};

export const map_show_neighbour_links = /** @type {(inputs: Map_Show_Neighbour_LinksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать связи с соседями`)
};

export const map_show_provider_mesh = /** @type {(inputs: Map_Show_Provider_MeshInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Показать сеть ${i?.provider}`)
};

export const map_snap_label = /** @type {(inputs: Map_Snap_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Привязка к сетке и стенам`)
};

export const map_snap_off = /** @type {(inputs: Map_Snap_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выключить привязку (или удерживать Alt)`)
};

export const map_snap_on = /** @type {(inputs: Map_Snap_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включить привязку`)
};

export const map_thickness = /** @type {(inputs: Map_ThicknessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Толщина`)
};

export const map_title = /** @type {(inputs: Map_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Карта`)
};

export const map_tool_area = /** @type {(inputs: Map_Tool_AreaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Площадь`)
};

export const map_tool_cased_opening = /** @type {(inputs: Map_Tool_Cased_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проём без двери`)
};

export const map_tool_cut_opening = /** @type {(inputs: Map_Tool_Cut_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вырезать отверстие`)
};

export const map_tool_door = /** @type {(inputs: Map_Tool_DoorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дверь`)
};

export const map_tool_draw_walls = /** @type {(inputs: Map_Tool_Draw_WallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Рисовать стены`)
};

export const map_tool_length = /** @type {(inputs: Map_Tool_LengthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Длина`)
};

export const map_tool_measure = /** @type {(inputs: Map_Tool_MeasureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Измерить`)
};

export const map_tool_move = /** @type {(inputs: Map_Tool_MoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переместить`)
};

export const map_tool_resize = /** @type {(inputs: Map_Tool_ResizeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить размер`)
};

export const map_tool_rotate = /** @type {(inputs: Map_Tool_RotateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поворот`)
};

export const map_tool_select = /** @type {(inputs: Map_Tool_SelectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать`)
};

export const map_tool_stamp_room = /** @type {(inputs: Map_Tool_Stamp_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить комнату`)
};

export const map_tool_window = /** @type {(inputs: Map_Tool_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Окно`)
};

export const map_undo = /** @type {(inputs: Map_UndoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отменить`)
};

export const map_unlink_room = /** @type {(inputs: Map_Unlink_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отсоединить комнату`)
};

export const map_unlock_room = /** @type {(inputs: Map_Unlock_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Разблокировать комнату`)
};

export const map_view_connectivity = /** @type {(inputs: Map_View_ConnectivityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связность`)
};

export const map_view_light = /** @type {(inputs: Map_View_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Свет`)
};

export const map_view_picker = /** @type {(inputs: Map_View_PickerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Режим карты`)
};

export const map_view_temperature = /** @type {(inputs: Map_View_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Температура`)
};

export const map_wall_thickness_aria = /** @type {(inputs: Map_Wall_Thickness_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Толщина стены в метрах`)
};

export const member_add_failed = /** @type {(inputs: Member_Add_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось добавить участника.`)
};

export const member_empty = /** @type {(inputs: Member_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет участников`)
};

export const member_more = /** @type {(inputs: Member_MoreInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`+ещё ${i?.count}`)
};

export const member_search = /** @type {(inputs: Member_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск участников…`)
};

export const nav_action = /** @type {(inputs: Nav_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действие`)
};

export const nav_active_alarms = /** @type {(inputs: Nav_Active_AlarmsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} активное оповещение`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} активных оповещения`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} активных оповещений`);
	return /** @type {LocalizedString} */ (`${i?.count} активного оповещения`)
	
};

export const nav_activity = /** @type {(inputs: Nav_ActivityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активность`)
};

export const nav_alarms = /** @type {(inputs: Nav_AlarmsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оповещения`)
};

export const nav_audit = /** @type {(inputs: Nav_AuditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Журнал изменений`)
};

export const nav_automations = /** @type {(inputs: Nav_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автоматизации`)
};

export const nav_chat = /** @type {(inputs: Nav_ChatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Чат`)
};

export const nav_dashboard = /** @type {(inputs: Nav_DashboardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Панель управления`)
};

export const nav_data_viewer = /** @type {(inputs: Nav_Data_ViewerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Анализ данных`)
};

export const nav_devices = /** @type {(inputs: Nav_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройства`)
};

export const nav_effects = /** @type {(inputs: Nav_EffectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффекты`)
};

export const nav_groups = /** @type {(inputs: Nav_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Группы`)
};

export const nav_integrations = /** @type {(inputs: Nav_IntegrationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интеграции`)
};

export const nav_log_out = /** @type {(inputs: Nav_Log_OutInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выйти (${i?.name})`)
};

export const nav_logs = /** @type {(inputs: Nav_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Журнал`)
};

export const nav_maintenance = /** @type {(inputs: Nav_MaintenanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обслуживание`)
};

export const nav_maintenance_tasks = /** @type {(inputs: Nav_Maintenance_TasksInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} задача обслуживания`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} задачи обслуживания`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} задач обслуживания`);
	return /** @type {LocalizedString} */ (`${i?.count} задачи обслуживания`)
	
};

export const nav_map = /** @type {(inputs: Nav_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Карта`)
};

export const nav_menu = /** @type {(inputs: Nav_MenuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Меню`)
};

export const nav_monitoring = /** @type {(inputs: Nav_MonitoringInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мониторинг`)
};

export const nav_profile = /** @type {(inputs: Nav_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Профиль`)
};

export const nav_rooms = /** @type {(inputs: Nav_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const nav_scenes = /** @type {(inputs: Nav_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцены`)
};

export const nav_settings = /** @type {(inputs: Nav_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройки`)
};

export const nav_signed_in_as = /** @type {(inputs: Nav_Signed_In_AsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Вход выполнен: ${i?.name}`)
};

export const nav_system = /** @type {(inputs: Nav_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Система`)
};

export const nav_things = /** @type {(inputs: Nav_ThingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вещи`)
};

export const nav_users = /** @type {(inputs: Nav_UsersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пользователи`)
};

export const nav_webhooks = /** @type {(inputs: Nav_WebhooksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхуки`)
};

export const passkey_add = /** @type {(inputs: Passkey_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить ключ`)
};

export const passkey_add_help = /** @type {(inputs: Passkey_Add_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердите личность, затем выберите, где сохранить ключ.`)
};

export const passkey_added = /** @type {(inputs: Passkey_AddedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавлен ${i?.date}`)
};

export const passkey_already_added = /** @type {(inputs: Passkey_Already_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Этот ключ уже зарегистрирован.`)
};

export const passkey_confirmation_failed = /** @type {(inputs: Passkey_Confirmation_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось подтвердить личность. Попробуйте ещё раз.`)
};

export const passkey_empty = /** @type {(inputs: Passkey_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Входите без пароля по отпечатку пальца, лицу или ПИН-коду устройства.`)
};

export const passkey_failed = /** @type {(inputs: Passkey_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось проверить ключ. Попробуйте ещё раз.`)
};

export const passkey_fallback = /** @type {(inputs: Passkey_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ключ доступа`)
};

export const passkey_load_failed = /** @type {(inputs: Passkey_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить ключи доступа.`)
};

export const passkey_login = /** @type {(inputs: Passkey_LoginInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Войти с ключом доступа`)
};

export const passkey_name = /** @type {(inputs: Passkey_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя (необязательно)`)
};

export const passkey_or = /** @type {(inputs: Passkey_OrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`или`)
};

export const passkey_password_instead = /** @type {(inputs: Passkey_Password_InsteadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использовать пароль`)
};

export const passkey_remove = /** @type {(inputs: Passkey_RemoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить ключ`)
};

export const passkey_remove_help = /** @type {(inputs: Passkey_Remove_HelpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Вы не сможете войти в Hive с ключом «${i?.name}». Его также можно удалить из менеджера паролей.`)
};

export const passkey_remove_label = /** @type {(inputs: Passkey_Remove_LabelInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»`)
};

export const passkey_rename = /** @type {(inputs: Passkey_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переименовать ключ`)
};

export const passkey_rename_help = /** @type {(inputs: Passkey_Rename_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя видно только в вашем профиле Hive.`)
};

export const passkey_rename_label = /** @type {(inputs: Passkey_Rename_LabelInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Переименовать «${i?.name}»`)
};

export const passkey_save_failed = /** @type {(inputs: Passkey_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить ключ доступа. Повторите попытку.`)
};

export const passkey_title = /** @type {(inputs: Passkey_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ключи доступа`)
};

export const passkey_unavailable = /** @type {(inputs: Passkey_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для ключей доступа нужен совместимый браузер и доверенный адрес Hive по HTTPS или localhost.`)
};

export const passkey_unused = /** @type {(inputs: Passkey_UnusedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ещё не использовался`)
};

export const passkey_used = /** @type {(inputs: Passkey_UsedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последнее использование ${i?.date}`)
};

export const passkey_verify = /** @type {(inputs: Passkey_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердите действие с помощью существующего ключа.`)
};

export const passkey_verify_instead = /** @type {(inputs: Passkey_Verify_InsteadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использовать ключ доступа`)
};

export const path_span = /** @type {(inputs: Path_SpanInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.span} м`)
};

export const pattern_add = /** @type {(inputs: Pattern_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить точку`)
};

export const pattern_amber = /** @type {(inputs: Pattern_AmberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Янтарь`)
};

export const pattern_angle = /** @type {(inputs: Pattern_AngleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Угол`)
};

export const pattern_apply = /** @type {(inputs: Pattern_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применить`)
};

export const pattern_bend = /** @type {(inputs: Pattern_BendInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить изгиб`)
};

export const pattern_blossom = /** @type {(inputs: Pattern_BlossomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цветение`)
};

export const pattern_bounce = /** @type {(inputs: Pattern_BounceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отскок`)
};

export const pattern_breathe = /** @type {(inputs: Pattern_BreatheInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дыхание`)
};

export const pattern_chase = /** @type {(inputs: Pattern_ChaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Погоня`)
};

export const pattern_cycle = /** @type {(inputs: Pattern_CycleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цикл (секунды)`)
};

export const pattern_expand = /** @type {(inputs: Pattern_ExpandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расширение`)
};

export const pattern_fill = /** @type {(inputs: Pattern_FillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заполнение`)
};

export const pattern_flow = /** @type {(inputs: Pattern_FlowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поток`)
};

export const pattern_forest = /** @type {(inputs: Pattern_ForestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лес`)
};

export const pattern_gradient = /** @type {(inputs: Pattern_GradientInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Градиент`)
};

export const pattern_hex = /** @type {(inputs: Pattern_HexInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвет в формате HEX`)
};

export const pattern_layout = /** @type {(inputs: Pattern_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расположение`)
};

export const pattern_master = /** @type {(inputs: Pattern_MasterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Общая яркость`)
};

export const pattern_mirror = /** @type {(inputs: Pattern_MirrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отразить`)
};

export const pattern_motion = /** @type {(inputs: Pattern_MotionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Движение`)
};

export const pattern_name = /** @type {(inputs: Pattern_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Узор`)
};

export const pattern_next_stop = /** @type {(inputs: Pattern_Next_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Следующая точка`)
};

export const pattern_none = /** @type {(inputs: Pattern_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Без узора`)
};

export const pattern_ocean = /** @type {(inputs: Pattern_OceanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Океан`)
};

export const pattern_paint = /** @type {(inputs: Pattern_PaintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Раскрасить зоны`)
};

export const pattern_paint_hint = /** @type {(inputs: Pattern_Paint_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проведите по ленте, чтобы выбрать несколько зон.`)
};

export const pattern_path = /** @type {(inputs: Pattern_PathInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связный путь`)
};

export const pattern_pause = /** @type {(inputs: Pattern_PauseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Приостановить предпросмотр`)
};

export const pattern_play = /** @type {(inputs: Pattern_PlayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустить предпросмотр`)
};

export const pattern_position = /** @type {(inputs: Pattern_PositionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Позиция`)
};

export const pattern_positions = /** @type {(inputs: Pattern_PositionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Зоны`)
};

export const pattern_presets = /** @type {(inputs: Pattern_PresetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Наборы`)
};

export const pattern_prev_stop = /** @type {(inputs: Pattern_Prev_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предыдущая точка`)
};

export const pattern_preview = /** @type {(inputs: Pattern_PreviewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предпросмотр`)
};

export const pattern_rainbow = /** @type {(inputs: Pattern_RainbowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Радуга`)
};

export const pattern_remove_stop = /** @type {(inputs: Pattern_Remove_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить точку`)
};

export const pattern_repeat = /** @type {(inputs: Pattern_RepeatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повтор`)
};

export const pattern_reverse = /** @type {(inputs: Pattern_ReverseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обратить`)
};

export const pattern_save = /** @type {(inputs: Pattern_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранить как узор`)
};

export const pattern_selected = /** @type {(inputs: Pattern_SelectedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Точка ${i?.index} из ${i?.total}`)
};

export const pattern_solid = /** @type {(inputs: Pattern_SolidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Один цвет`)
};

export const pattern_static = /** @type {(inputs: Pattern_StaticInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Статичный`)
};

export const pattern_stop = /** @type {(inputs: Pattern_StopInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Точка ${i?.index}`)
};

export const pattern_sunset = /** @type {(inputs: Pattern_SunsetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закат`)
};

export const pattern_sweep = /** @type {(inputs: Pattern_SweepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Направленная волна`)
};

export const pattern_wave = /** @type {(inputs: Pattern_WaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Волна`)
};

export const pattern_width = /** @type {(inputs: Pattern_WidthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ширина`)
};

export const pattern_zone = /** @type {(inputs: Pattern_ZoneInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Зона ${i?.index}`)
};

export const pattern_zone_count = /** @type {(inputs: Pattern_Zone_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} зона`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} зоны`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} зон`);
	return /** @type {LocalizedString} */ (`${i?.count} зоны`)
	
};

export const profile_account = /** @type {(inputs: Profile_AccountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Учётная запись`)
};

export const profile_avatar_clear_failed = /** @type {(inputs: Profile_Avatar_Clear_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить аватар.`)
};

export const profile_avatar_help = /** @type {(inputs: Profile_Avatar_HelpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`JPEG, PNG или WebP. Не более ${i?.size} МБ.`)
};

export const profile_avatar_too_large = /** @type {(inputs: Profile_Avatar_Too_LargeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Размер изображения превышает ${i?.size} МБ.`)
};

export const profile_avatar_upload_failed = /** @type {(inputs: Profile_Avatar_Upload_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить аватар.`)
};

export const profile_change_avatar = /** @type {(inputs: Profile_Change_AvatarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сменить аватар`)
};

export const profile_change_password = /** @type {(inputs: Profile_Change_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить пароль`)
};

export const profile_current_password = /** @type {(inputs: Profile_Current_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Текущий пароль`)
};

export const profile_display_name = /** @type {(inputs: Profile_Display_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отображаемое имя`)
};

export const profile_display_name_empty = /** @type {(inputs: Profile_Display_Name_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отображаемое имя не может быть пустым.`)
};

export const profile_haptics = /** @type {(inputs: Profile_HapticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тактильная отдача`)
};

export const profile_haptics_about = /** @type {(inputs: Profile_Haptics_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О тактильной отдаче`)
};

export const profile_haptics_enable = /** @type {(inputs: Profile_Haptics_EnableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включить тактильную отдачу`)
};

export const profile_haptics_help = /** @type {(inputs: Profile_Haptics_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Короткий отклик при прямом взаимодействии на поддерживаемых сенсорных устройствах.`)
};

export const profile_haptics_update_failed = /** @type {(inputs: Profile_Haptics_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить настройку тактильной отдачи.`)
};

export const profile_language = /** @type {(inputs: Profile_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Язык`)
};

export const profile_language_about = /** @type {(inputs: Profile_Language_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О языке`)
};

export const profile_language_help = /** @type {(inputs: Profile_Language_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменяет язык, используемый в Hive.`)
};

export const profile_language_update_failed = /** @type {(inputs: Profile_Language_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить язык`)
};

export const profile_login_again = /** @type {(inputs: Profile_Login_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пожалуйста, войдите ещё раз с новым паролем.`)
};

export const profile_member_since = /** @type {(inputs: Profile_Member_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В системе с`)
};

export const profile_name_update_failed = /** @type {(inputs: Profile_Name_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить отображаемое имя.`)
};

export const profile_password_change_failed = /** @type {(inputs: Profile_Password_Change_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось изменить пароль.`)
};

export const profile_password_description = /** @type {(inputs: Profile_Password_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите текущий пароль, затем выберите новый.`)
};

export const profile_preferences = /** @type {(inputs: Profile_PreferencesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предпочтения`)
};

export const profile_removing = /** @type {(inputs: Profile_RemovingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удаление…`)
};

export const profile_sign_out_description = /** @type {(inputs: Profile_Sign_Out_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Завершить все активные сеансы этой учётной записи, включая текущий.`)
};

export const profile_sign_out_everywhere = /** @type {(inputs: Profile_Sign_Out_EverywhereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выйти везде`)
};

export const profile_sign_out_failed = /** @type {(inputs: Profile_Sign_Out_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось выйти везде.`)
};

export const profile_sign_out_success = /** @type {(inputs: Profile_Sign_Out_SuccessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сеансы на всех устройствах завершены. Войдите снова.`)
};

export const profile_signing_out = /** @type {(inputs: Profile_Signing_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выход из системы…`)
};

export const profile_temperature_about = /** @type {(inputs: Profile_Temperature_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О единице измерения температуры`)
};

export const profile_temperature_celsius = /** @type {(inputs: Profile_Temperature_CelsiusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цельсия (°С)`)
};

export const profile_temperature_fahrenheit = /** @type {(inputs: Profile_Temperature_FahrenheitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фаренгейт (°F)`)
};

export const profile_temperature_help = /** @type {(inputs: Profile_Temperature_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применяется везде, где отображается температура. Значения хранятся в градусах Цельсия.`)
};

export const profile_temperature_unit = /** @type {(inputs: Profile_Temperature_UnitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Единица измерения температуры`)
};

export const profile_temperature_update_failed = /** @type {(inputs: Profile_Temperature_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить единицы измерения температуры.`)
};

export const profile_theme = /** @type {(inputs: Profile_ThemeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тема`)
};

export const profile_theme_about = /** @type {(inputs: Profile_Theme_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О теме`)
};

export const profile_theme_dark = /** @type {(inputs: Profile_Theme_DarkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тёмная`)
};

export const profile_theme_help = /** @type {(inputs: Profile_Theme_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройка сохраняется для каждого пользователя. До входа используется последняя выбранная на этом устройстве тема.`)
};

export const profile_theme_light = /** @type {(inputs: Profile_Theme_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Светлая`)
};

export const profile_theme_update_failed = /** @type {(inputs: Profile_Theme_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить тему.`)
};

export const profile_time_12_hour = /** @type {(inputs: Profile_Time_12_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`12-часовой`)
};

export const profile_time_24_hour = /** @type {(inputs: Profile_Time_24_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`24-часовой`)
};

export const profile_time_format = /** @type {(inputs: Profile_Time_FormatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Формат времени`)
};

export const profile_time_format_about = /** @type {(inputs: Profile_Time_Format_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О формате времени`)
};

export const profile_time_format_help = /** @type {(inputs: Profile_Time_Format_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применяется везде, где отображается время. Формат дат зависит от выбранного языка.`)
};

export const profile_time_update_failed = /** @type {(inputs: Profile_Time_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить формат времени.`)
};

export const profile_username = /** @type {(inputs: Profile_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя пользователя`)
};

export const remove_all_devices = /** @type {(inputs: Remove_All_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить все устройства`)
};

export const remove_device_failed = /** @type {(inputs: Remove_Device_FailedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Не удалось удалить «${i?.name}». Повторите попытку.`)
};

export const remove_devices_failed = /** @type {(inputs: Remove_Devices_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить выбранные устройства. Повторите попытку.`)
};

export const remove_from_hive = /** @type {(inputs: Remove_From_HiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить из Hive`)
};

export const remove_impact = /** @type {(inputs: Remove_ImpactInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Затронутые объекты (${i?.count})`)
};

export const remove_type = /** @type {(inputs: Remove_TypeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Введите «${i?.value}» для подтверждения`)
};

export const remove_warning = /** @type {(inputs: Remove_WarningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настройки, история и ссылки на устройства в Hive будут удалены навсегда. Общие автоматизации могут потребовать исправления. Сопряжение сохранится.`)
};

export const room_add = /** @type {(inputs: Room_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить в комнату`)
};

export const room_add_description = /** @type {(inputs: Room_Add_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите одно или несколько устройств, которые хотите добавить в эту комнату.`)
};

export const room_add_device_group = /** @type {(inputs: Room_Add_Device_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить устройство или группу`)
};

export const room_add_generic = /** @type {(inputs: Room_Add_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить устройства`)
};

export const room_add_named = /** @type {(inputs: Room_Add_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавить устройства в ${i?.name}`)
};

export const room_add_search_description = /** @type {(inputs: Room_Add_Search_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Найдите устройства или группы, которые можно добавить в эту комнату.`)
};

export const room_adjust_color = /** @type {(inputs: Room_Adjust_ColorInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Настроить цвет для ${i?.name}`)
};

export const room_appliances = /** @type {(inputs: Room_AppliancesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Бытовая техника`)
};

export const room_create = /** @type {(inputs: Room_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать комнату`)
};

export const room_create_description = /** @type {(inputs: Room_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назовите новую комнату. Устройства можно добавить позже.`)
};

export const room_create_failed = /** @type {(inputs: Room_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать комнату.`)
};

export const room_create_first = /** @type {(inputs: Room_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать первую комнату`)
};

export const room_create_more = /** @type {(inputs: Room_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать ещё`)
};

export const room_creating = /** @type {(inputs: Room_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание…`)
};

export const room_delete = /** @type {(inputs: Room_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить комнату`)
};

export const room_delete_description = /** @type {(inputs: Room_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Это действие невозможно отменить.`)
};

export const room_delete_failed = /** @type {(inputs: Room_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить комнату.`)
};

export const room_delete_many_description = /** @type {(inputs: Room_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`При этом выбранные комнаты и назначения им устройств будут удалены без возможности восстановления. Это невозможно отменить.`)
};

export const room_delete_many_failed = /** @type {(inputs: Room_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить комнаты.`)
};

export const room_delete_many_title = /** @type {(inputs: Room_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} комнату?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} комнаты?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} комнат?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} комнаты?`)
	
};

export const room_delete_named = /** @type {(inputs: Room_Delete_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»?`)
};

export const room_drawer_description = /** @type {(inputs: Room_Drawer_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцены и освещение этой комнаты.`)
};

export const room_edit = /** @type {(inputs: Room_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать комнату`)
};

export const room_generic = /** @type {(inputs: Room_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната`)
};

export const room_lights = /** @type {(inputs: Room_LightsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Освещение`)
};

export const room_members_empty = /** @type {(inputs: Room_Members_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет участников`)
};

export const room_name = /** @type {(inputs: Room_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название комнаты`)
};

export const room_no_match = /** @type {(inputs: Room_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ни одна комната не соответствует вашим фильтрам.`)
};

export const room_none = /** @type {(inputs: Room_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет комнат`)
};

export const room_rename_failed = /** @type {(inputs: Room_Rename_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось переименовать комнату.`)
};

export const room_save_failed = /** @type {(inputs: Room_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить комнату.`)
};

export const room_search = /** @type {(inputs: Room_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Искать комнаты…`)
};

export const saved_automation_reload_failed = /** @type {(inputs: Saved_Automation_Reload_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменения сохранены. Hive не удалось перезагрузить автоматизации. Прежние правила остаются активными.`)
};

export const saved_scene_deactivation_failed = /** @type {(inputs: Saved_Scene_Deactivation_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена сохранена. Hive не удалось остановить активную сцену.`)
};

export const saved_timezone_failed = /** @type {(inputs: Saved_Timezone_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Часовой пояс сохранён. Автоматизации продолжают использовать прежний часовой пояс.`)
};

export const scene_action_apply = /** @type {(inputs: Scene_Action_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применить`)
};

export const scene_action_stop = /** @type {(inputs: Scene_Action_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановить`)
};

export const scene_add_source = /** @type {(inputs: Scene_Add_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить источник`)
};

export const scene_back = /** @type {(inputs: Scene_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назад к сценам`)
};

export const scene_choose_icon = /** @type {(inputs: Scene_Choose_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать значок сцены`)
};

export const scene_create_add_selector = /** @type {(inputs: Scene_Create_Add_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить фильтр`)
};

export const scene_create_breadcrumb = /** @type {(inputs: Scene_Create_BreadcrumbInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание`)
};

export const scene_create_building = /** @type {(inputs: Scene_Create_BuildingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание…`)
};

export const scene_create_creating = /** @type {(inputs: Scene_Create_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание…`)
};

export const scene_create_error_choose_vibe = /** @type {(inputs: Scene_Create_Error_Choose_VibeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перед продолжением нужно выбрать вариант освещения.`)
};

export const scene_create_error_create = /** @type {(inputs: Scene_Create_Error_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать сцену.`)
};

export const scene_create_full_color = /** @type {(inputs: Scene_Create_Full_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все цвета`)
};

export const scene_create_loading_gallery = /** @type {(inputs: Scene_Create_Loading_GalleryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка галереи`)
};

export const scene_create_name_placeholder = /** @type {(inputs: Scene_Create_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вечернее сияние`)
};

export const scene_create_no_gallery = /** @type {(inputs: Scene_Create_No_GalleryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцены галереи недоступны.`)
};

export const scene_create_photo_atmosphere = /** @type {(inputs: Scene_Create_Photo_AtmosphereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Атмосфера из фото`)
};

export const scene_create_photo_formats = /** @type {(inputs: Scene_Create_Photo_FormatsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`JPEG, PNG, WebP или другое изображение, поддерживаемое браузером.`)
};

export const scene_create_photo_privacy = /** @type {(inputs: Scene_Create_Photo_PrivacyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive использует небольшой образец цвета; ваша фотография останется в этом браузере.`)
};

export const scene_create_supporting_description = /** @type {(inputs: Scene_Create_Supporting_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте управляемые устройства.`)
};

export const scene_create_turn_on = /** @type {(inputs: Scene_Create_Turn_OnInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Включить ${i?.name}`)
};

export const scene_create_vibe_preview_empty = /** @type {(inputs: Scene_Create_Vibe_Preview_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Здесь появится результат.`)
};

export const scene_create_whites_only = /** @type {(inputs: Scene_Create_Whites_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Только белый свет`)
};

export const scene_editor_add = /** @type {(inputs: Scene_Editor_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить`)
};

export const scene_editor_add_lighting_targets = /** @type {(inputs: Scene_Editor_Add_Lighting_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить объекты освещения`)
};

export const scene_editor_add_selector = /** @type {(inputs: Scene_Editor_Add_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить фильтр`)
};

export const scene_editor_add_supporting = /** @type {(inputs: Scene_Editor_Add_SupportingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить дополнительные устройства`)
};

export const scene_editor_add_supporting_description = /** @type {(inputs: Scene_Editor_Add_Supporting_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте управляемые несветовые устройства.`)
};

export const scene_editor_adjust_device = /** @type {(inputs: Scene_Editor_Adjust_DeviceInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Настроить ${i?.name}`)
};

export const scene_editor_brightness = /** @type {(inputs: Scene_Editor_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Яркость`)
};

export const scene_editor_capture = /** @type {(inputs: Scene_Editor_CaptureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запомнить`)
};

export const scene_editor_capture_all = /** @type {(inputs: Scene_Editor_Capture_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запомнить всё`)
};

export const scene_editor_change = /** @type {(inputs: Scene_Editor_ChangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить`)
};

export const scene_editor_change_source = /** @type {(inputs: Scene_Editor_Change_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить источник`)
};

export const scene_editor_choose_effect = /** @type {(inputs: Scene_Editor_Choose_EffectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать эффект для ${i?.name}`)
};

export const scene_editor_choose_targets = /** @type {(inputs: Scene_Editor_Choose_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройства, группы или комнаты.`)
};

export const scene_editor_clear = /** @type {(inputs: Scene_Editor_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Очистить`)
};

export const scene_editor_clear_override = /** @type {(inputs: Scene_Editor_Clear_OverrideInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить переопределение для ${i?.name}`)
};

export const scene_editor_color = /** @type {(inputs: Scene_Editor_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвет`)
};

export const scene_editor_devices = /** @type {(inputs: Scene_Editor_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройства`)
};

export const scene_editor_done = /** @type {(inputs: Scene_Editor_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Готово`)
};

export const scene_editor_edit = /** @type {(inputs: Scene_Editor_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать`)
};

export const scene_editor_edit_item = /** @type {(inputs: Scene_Editor_Edit_ItemInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Редактировать ${i?.name}`)
};

export const scene_editor_edit_selector = /** @type {(inputs: Scene_Editor_Edit_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменить фильтр`)
};

export const scene_editor_effect = /** @type {(inputs: Scene_Editor_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эффект`)
};

export const scene_editor_empty = /** @type {(inputs: Scene_Editor_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пусто.`)
};

export const scene_editor_groups = /** @type {(inputs: Scene_Editor_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Группы`)
};

export const scene_editor_lighting = /** @type {(inputs: Scene_Editor_LightingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Освещение`)
};

export const scene_editor_live = /** @type {(inputs: Scene_Editor_LiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В реальном времени`)
};

export const scene_editor_live_power = /** @type {(inputs: Scene_Editor_Live_PowerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: текущее питание`)
};

export const scene_editor_motion_enabled = /** @type {(inputs: Scene_Editor_Motion_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Движение включено`)
};

export const scene_editor_movement = /** @type {(inputs: Scene_Editor_MovementInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Движение`)
};

export const scene_editor_movement_alive = /** @type {(inputs: Scene_Editor_Movement_AliveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Живое`)
};

export const scene_editor_movement_flowing = /** @type {(inputs: Scene_Editor_Movement_FlowingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перетекающее`)
};

export const scene_editor_movement_gentle = /** @type {(inputs: Scene_Editor_Movement_GentleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Плавное`)
};

export const scene_editor_movement_still = /** @type {(inputs: Scene_Editor_Movement_StillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неподвижное`)
};

export const scene_editor_nesting_limit = /** @type {(inputs: Scene_Editor_Nesting_LimitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Достигнут предел вложенности.`)
};

export const scene_editor_off = /** @type {(inputs: Scene_Editor_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выключено`)
};

export const scene_editor_output_overloaded = /** @type {(inputs: Scene_Editor_Output_OverloadedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Чтобы возобновить движение, уменьшите количество ламп Zigbee.`)
};

export const scene_editor_output_too_fast = /** @type {(inputs: Scene_Editor_Output_Too_FastInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Лампы не успевают менять цвет. Чтобы возобновить движение, увеличьте длительность цикла хотя бы до ${i?.duration}.`)
};

export const scene_editor_pace = /** @type {(inputs: Scene_Editor_PaceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цикл`)
};

export const scene_editor_power = /** @type {(inputs: Scene_Editor_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Питание`)
};

export const scene_editor_remove = /** @type {(inputs: Scene_Editor_RemoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить`)
};

export const scene_editor_remove_item = /** @type {(inputs: Scene_Editor_Remove_ItemInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить ${i?.name}`)
};

export const scene_editor_remove_source = /** @type {(inputs: Scene_Editor_Remove_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить источник`)
};

export const scene_editor_rooms = /** @type {(inputs: Scene_Editor_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const scene_editor_selector = /** @type {(inputs: Scene_Editor_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фильтр`)
};

export const scene_editor_selector_name = /** @type {(inputs: Scene_Editor_Selector_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название фильтра`)
};

export const scene_editor_set_power = /** @type {(inputs: Scene_Editor_Set_PowerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Установить питание для ${i?.name}`)
};

export const scene_editor_shuffle = /** @type {(inputs: Scene_Editor_ShuffleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Рандомизировать`)
};

export const scene_editor_simple = /** @type {(inputs: Scene_Editor_SimpleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обычный`)
};

export const scene_editor_state = /** @type {(inputs: Scene_Editor_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

export const scene_editor_supporting_devices = /** @type {(inputs: Scene_Editor_Supporting_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дополнительные устройства`)
};

export const scene_editor_targets = /** @type {(inputs: Scene_Editor_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Объекты`)
};

export const scene_error_save = /** @type {(inputs: Scene_Error_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить сцену.`)
};

export const scene_fallback = /** @type {(inputs: Scene_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена`)
};

export const scene_generic = /** @type {(inputs: Scene_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцена`)
};

export const scene_incomplete = /** @type {(inputs: Scene_IncompleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство удалено. Проверьте оставшиеся источники света и сохраните сцену.`)
};

export const scene_loading = /** @type {(inputs: Scene_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка сцены…`)
};

export const scene_name_aria = /** @type {(inputs: Scene_Name_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название сцены`)
};

export const scene_not_found = /** @type {(inputs: Scene_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эту сцену не удалось найти.`)
};

export const scenes_add_target = /** @type {(inputs: Scenes_Add_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить объект`)
};

export const scenes_add_targets = /** @type {(inputs: Scenes_Add_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить объекты`)
};

export const scenes_add_targets_description = /** @type {(inputs: Scenes_Add_Targets_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите устройства, группы или комнаты для включения в эту сцену.`)
};

export const scenes_add_targets_to = /** @type {(inputs: Scenes_Add_Targets_ToInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Добавить объекты в ${i?.name}`)
};

export const scenes_apply = /** @type {(inputs: Scenes_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Применить сцену`)
};

export const scenes_column_breakdown = /** @type {(inputs: Scenes_Column_BreakdownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состав`)
};

export const scenes_column_created_by = /** @type {(inputs: Scenes_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автор`)
};

export const scenes_column_name = /** @type {(inputs: Scenes_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const scenes_column_rooms = /** @type {(inputs: Scenes_Column_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const scenes_column_targets = /** @type {(inputs: Scenes_Column_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Объекты`)
};

export const scenes_create = /** @type {(inputs: Scenes_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать сцену`)
};

export const scenes_create_first = /** @type {(inputs: Scenes_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать первую сцену`)
};

export const scenes_create_short = /** @type {(inputs: Scenes_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать`)
};

export const scenes_delete_description = /** @type {(inputs: Scenes_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»? Это действие невозможно отменить.`)
};

export const scenes_delete_many_description = /** @type {(inputs: Scenes_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`При этом выбранные сцены и их композиции будут удалены без возможности восстановления. Это невозможно отменить.`)
};

export const scenes_delete_many_title = /** @type {(inputs: Scenes_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} сцену?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} сцены?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} сцен?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} сцены?`)
	
};

export const scenes_delete_title = /** @type {(inputs: Scenes_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить сцену`)
};

export const scenes_device_count = /** @type {(inputs: Scenes_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} устройство`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} устройства`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} устройств`);
	return /** @type {LocalizedString} */ (`${i?.count} устройства`)
	
};

export const scenes_devices = /** @type {(inputs: Scenes_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройства`)
};

export const scenes_edit = /** @type {(inputs: Scenes_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать сцену`)
};

export const scenes_empty = /** @type {(inputs: Scenes_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет сцен`)
};

export const scenes_error_apply = /** @type {(inputs: Scenes_Error_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось применить сцену.`)
};

export const scenes_error_delete = /** @type {(inputs: Scenes_Error_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить сцену.`)
};

export const scenes_error_delete_many = /** @type {(inputs: Scenes_Error_Delete_ManyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить сцены.`)
};

export const scenes_error_icon = /** @type {(inputs: Scenes_Error_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось изменить значок.`)
};

export const scenes_error_rename = /** @type {(inputs: Scenes_Error_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось переименовать сцену.`)
};

export const scenes_error_stop = /** @type {(inputs: Scenes_Error_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось остановить сцену.`)
};

export const scenes_error_update = /** @type {(inputs: Scenes_Error_UpdateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить сцену.`)
};

export const scenes_filter_device = /** @type {(inputs: Scenes_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const scenes_filter_empty = /** @type {(inputs: Scenes_Filter_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пусто`)
};

export const scenes_filter_room = /** @type {(inputs: Scenes_Filter_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната`)
};

export const scenes_filter_target = /** @type {(inputs: Scenes_Filter_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Объект`)
};

export const scenes_groups = /** @type {(inputs: Scenes_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Группы`)
};

export const scenes_loading = /** @type {(inputs: Scenes_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка сцен…`)
};

export const scenes_member_count = /** @type {(inputs: Scenes_Member_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} участник`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} участника`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} участников`);
	return /** @type {LocalizedString} */ (`${i?.count} участника`)
	
};

export const scenes_no_match = /** @type {(inputs: Scenes_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет сцен, соответствующих вашим фильтрам.`)
};

export const scenes_no_targets = /** @type {(inputs: Scenes_No_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет объектов`)
};

export const scenes_rooms = /** @type {(inputs: Scenes_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комнаты`)
};

export const scenes_search = /** @type {(inputs: Scenes_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск сцен…`)
};

export const scenes_select = /** @type {(inputs: Scenes_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать ${i?.name}`)
};

export const scenes_stop = /** @type {(inputs: Scenes_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остановить сцену`)
};

export const scenes_target_count = /** @type {(inputs: Scenes_Target_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} объект`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} объекта`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} объектов`);
	return /** @type {LocalizedString} */ (`${i?.count} объекта`)
	
};

export const scenes_title = /** @type {(inputs: Scenes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сцены`)
};

export const sensor_contact = /** @type {(inputs: Sensor_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Контакт`)
};

export const sensor_details = /** @type {(inputs: Sensor_DetailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Детали датчика`)
};

export const sensor_device_posture = /** @type {(inputs: Sensor_Device_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Положение устройства`)
};

export const sensor_door = /** @type {(inputs: Sensor_DoorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дверь`)
};

export const sensor_humidity = /** @type {(inputs: Sensor_HumidityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Влажность`)
};

export const sensor_illuminance = /** @type {(inputs: Sensor_IlluminanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Освещённость`)
};

export const sensor_motion = /** @type {(inputs: Sensor_MotionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Движение`)
};

export const sensor_no_readings = /** @type {(inputs: Sensor_No_ReadingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показания датчиков отсутствуют.`)
};

export const sensor_orientation = /** @type {(inputs: Sensor_OrientationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ориентация`)
};

export const sensor_presence = /** @type {(inputs: Sensor_PresenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Присутствие`)
};

export const sensor_pressure = /** @type {(inputs: Sensor_PressureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Давление`)
};

export const sensor_temperature = /** @type {(inputs: Sensor_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Температура`)
};

export const sensor_window = /** @type {(inputs: Sensor_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Окно`)
};

export const settings_history = /** @type {(inputs: Settings_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`История`)
};

export const settings_internals = /** @type {(inputs: Settings_InternalsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Системные параметры`)
};

export const settings_log_debug = /** @type {(inputs: Settings_Log_DebugInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отладка`)
};

export const settings_log_error = /** @type {(inputs: Settings_Log_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибка`)
};

export const settings_log_info = /** @type {(inputs: Settings_Log_InfoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Информация`)
};

export const settings_log_level = /** @type {(inputs: Settings_Log_LevelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фильтр журнала`)
};

export const settings_log_warn = /** @type {(inputs: Settings_Log_WarnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предупреждение`)
};

export const settings_retention_aria = /** @type {(inputs: Settings_Retention_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дни хранения`)
};

export const settings_retention_days = /** @type {(inputs: Settings_Retention_DaysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Хранение (дни)`)
};

export const settings_retention_help = /** @type {(inputs: Settings_Retention_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Записи о состоянии устройств старше указанного срока удаляются каждые 6 часов.`)
};

export const settings_retention_invalid = /** @type {(inputs: Settings_Retention_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите количество дней больше нуля.`)
};

export const settings_save_failed = /** @type {(inputs: Settings_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить настройки.`)
};

export const settings_time_zone = /** @type {(inputs: Settings_Time_ZoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Часовой пояс`)
};

export const settings_time_zone_browser = /** @type {(inputs: Settings_Time_Zone_BrowserInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.zone} (этот браузер)`)
};

export const settings_time_zone_help = /** @type {(inputs: Settings_Time_Zone_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расписания, временные окна и дни недели в автоматизациях следуют этому часовому поясу.`)
};

export const settings_time_zone_search = /** @type {(inputs: Settings_Time_Zone_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск часовых поясов`)
};

export const settings_time_zone_server = /** @type {(inputs: Settings_Time_Zone_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Местное время сервера`)
};

export const shared_actions = /** @type {(inputs: Shared_ActionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Действия`)
};

export const shared_add_items = /** @type {(inputs: Shared_Add_ItemsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Добавить ${i?.count} элемент`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Добавить ${i?.count} элемента`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Добавить ${i?.count} элементов`);
	return /** @type {LocalizedString} */ (`Добавить ${i?.count} элемента`)
	
};

export const shared_batch_actions = /** @type {(inputs: Shared_Batch_ActionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пакетные действия`)
};

export const shared_choose_icon = /** @type {(inputs: Shared_Choose_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбор значка`)
};

export const shared_clear_selection = /** @type {(inputs: Shared_Clear_SelectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Очистить выбор`)
};

export const shared_columns = /** @type {(inputs: Shared_ColumnsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Столбцы`)
};

export const shared_columns_restore = /** @type {(inputs: Shared_Columns_RestoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Восстановить настройки по умолчанию`)
};

export const shared_columns_show = /** @type {(inputs: Shared_Columns_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Редактировать столбцы`)
};

export const shared_date_end = /** @type {(inputs: Shared_Date_EndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Конец`)
};

export const shared_date_from = /** @type {(inputs: Shared_Date_FromInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`От`)
};

export const shared_date_last_days = /** @type {(inputs: Shared_Date_Last_DaysInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`За последние ${i?.count} день`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`За последние ${i?.count} дня`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`За последние ${i?.count} дней`);
	return /** @type {LocalizedString} */ (`За последние ${i?.count} дня`)
	
};

export const shared_date_last_hour = /** @type {(inputs: Shared_Date_Last_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний час`)
};

export const shared_date_last_hours = /** @type {(inputs: Shared_Date_Last_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`За последние ${i?.count} час`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`За последние ${i?.count} часа`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`За последние ${i?.count} часов`);
	return /** @type {LocalizedString} */ (`За последние ${i?.count} часа`)
	
};

export const shared_date_last_year = /** @type {(inputs: Shared_Date_Last_YearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`За последний год`)
};

export const shared_date_pick_range = /** @type {(inputs: Shared_Date_Pick_RangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать диапазон`)
};

export const shared_date_range = /** @type {(inputs: Shared_Date_RangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Диапазон дат`)
};

export const shared_date_start = /** @type {(inputs: Shared_Date_StartInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начало`)
};

export const shared_date_to = /** @type {(inputs: Shared_Date_ToInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`До`)
};

export const shared_device_count = /** @type {(inputs: Shared_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} устройство`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} устройства`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} устройств`);
	return /** @type {LocalizedString} */ (`${i?.count} устройства`)
	
};

export const shared_filters = /** @type {(inputs: Shared_FiltersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фильтры`)
};

export const shared_group_count = /** @type {(inputs: Shared_Group_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} группа`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} группы`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} групп`);
	return /** @type {LocalizedString} */ (`${i?.count} группы`)
	
};

export const shared_member_count = /** @type {(inputs: Shared_Member_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} участник`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} участника`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} участников`);
	return /** @type {LocalizedString} */ (`${i?.count} участника`)
	
};

export const shared_multi_room = /** @type {(inputs: Shared_Multi_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Несколько комнат`)
};

export const shared_next_month = /** @type {(inputs: Shared_Next_MonthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Следующий месяц`)
};

export const shared_no_matches = /** @type {(inputs: Shared_No_MatchesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Никаких совпадений.`)
};

export const shared_no_results = /** @type {(inputs: Shared_No_ResultsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Никаких результатов.`)
};

export const shared_no_results_found = /** @type {(inputs: Shared_No_Results_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Результаты не найдены.`)
};

export const shared_no_targets = /** @type {(inputs: Shared_No_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет объектов`)
};

export const shared_number_decrease = /** @type {(inputs: Shared_Number_DecreaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уменьшить значение`)
};

export const shared_number_increase = /** @type {(inputs: Shared_Number_IncreaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Увеличить значение`)
};

export const shared_pick_item = /** @type {(inputs: Shared_Pick_ItemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выберите элемент.`)
};

export const shared_previous_month = /** @type {(inputs: Shared_Previous_MonthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предыдущий месяц`)
};

export const shared_room_count = /** @type {(inputs: Shared_Room_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} комната`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} комнаты`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} комнат`);
	return /** @type {LocalizedString} */ (`${i?.count} комнаты`)
	
};

export const shared_select_all = /** @type {(inputs: Shared_Select_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать все`)
};

export const shared_select_all_rows = /** @type {(inputs: Shared_Select_All_RowsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать все строки`)
};

export const shared_select_item = /** @type {(inputs: Shared_Select_ItemInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать ${i?.name}`)
};

export const shared_select_row = /** @type {(inputs: Shared_Select_RowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать строку`)
};

export const shared_selected_count = /** @type {(inputs: Shared_Selected_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} выбрано`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} выбрано`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} выбрано`);
	return /** @type {LocalizedString} */ (`${i?.count} выбрано`)
	
};

export const shared_selector_count = /** @type {(inputs: Shared_Selector_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} фильтр`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} фильтра`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} фильтров`);
	return /** @type {LocalizedString} */ (`${i?.count} фильтра`)
	
};

export const shared_show_members = /** @type {(inputs: Shared_Show_MembersInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Показать участников ${i?.name}`)
};

export const shared_sidebar = /** @type {(inputs: Shared_SidebarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Боковая панель`)
};

export const shared_sidebar_description = /** @type {(inputs: Shared_Sidebar_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отображает мобильную навигацию.`)
};

export const shared_sidebar_toggle = /** @type {(inputs: Shared_Sidebar_ToggleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переключить боковую панель`)
};

export const shared_unsaved_description = /** @type {(inputs: Shared_Unsaved_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Если покинуть страницу, несохранённые изменения будут потеряны.`)
};

export const shared_unsaved_leave = /** @type {(inputs: Shared_Unsaved_LeaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выйти без сохранения`)
};

export const shared_unsaved_stay = /** @type {(inputs: Shared_Unsaved_StayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Остаться`)
};

export const shared_unsaved_title = /** @type {(inputs: Shared_Unsaved_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Несохранённые изменения`)
};

export const shared_view_cards = /** @type {(inputs: Shared_View_CardsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Галерея`)
};

export const shared_view_cards_aria = /** @type {(inputs: Shared_View_Cards_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Представление в виде галереи`)
};

export const shared_view_table = /** @type {(inputs: Shared_View_TableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Таблица`)
};

export const shared_view_table_aria = /** @type {(inputs: Shared_View_Table_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Табличное представление`)
};

export const standard_room_apartment = /** @type {(inputs: Standard_Room_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Квартира`)
};

export const standard_room_attic = /** @type {(inputs: Standard_Room_AtticInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Чердак`)
};

export const standard_room_backyard = /** @type {(inputs: Standard_Room_BackyardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Задний двор`)
};

export const standard_room_balcony = /** @type {(inputs: Standard_Room_BalconyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Балкон`)
};

export const standard_room_basement = /** @type {(inputs: Standard_Room_BasementInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подвал`)
};

export const standard_room_bathroom = /** @type {(inputs: Standard_Room_BathroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ванная`)
};

export const standard_room_bedroom = /** @type {(inputs: Standard_Room_BedroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Спальня`)
};

export const standard_room_boiler_room = /** @type {(inputs: Standard_Room_Boiler_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Котельная`)
};

export const standard_room_cellar = /** @type {(inputs: Standard_Room_CellarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Погреб`)
};

export const standard_room_childrens_room = /** @type {(inputs: Standard_Room_Childrens_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Детская`)
};

export const standard_room_closet = /** @type {(inputs: Standard_Room_ClosetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Чулан`)
};

export const standard_room_conservatory = /** @type {(inputs: Standard_Room_ConservatoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Зимний сад`)
};

export const standard_room_courtyard = /** @type {(inputs: Standard_Room_CourtyardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Внутренний двор`)
};

export const standard_room_deck = /** @type {(inputs: Standard_Room_DeckInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Веранда`)
};

export const standard_room_dining_room = /** @type {(inputs: Standard_Room_Dining_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Столовая`)
};

export const standard_room_dressing_room = /** @type {(inputs: Standard_Room_Dressing_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гардеробная`)
};

export const standard_room_driveway = /** @type {(inputs: Standard_Room_DrivewayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подъездная дорожка`)
};

export const standard_room_entryway = /** @type {(inputs: Standard_Room_EntrywayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прихожая`)
};

export const standard_room_front_yard = /** @type {(inputs: Standard_Room_Front_YardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Передний двор`)
};

export const standard_room_game_room = /** @type {(inputs: Standard_Room_Game_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игровая`)
};

export const standard_room_garage = /** @type {(inputs: Standard_Room_GarageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гараж`)
};

export const standard_room_garden = /** @type {(inputs: Standard_Room_GardenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сад`)
};

export const standard_room_greenhouse = /** @type {(inputs: Standard_Room_GreenhouseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Теплица`)
};

export const standard_room_guest_bathroom = /** @type {(inputs: Standard_Room_Guest_BathroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гостевая ванная`)
};

export const standard_room_guest_bedroom = /** @type {(inputs: Standard_Room_Guest_BedroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гостевая спальня`)
};

export const standard_room_guest_room = /** @type {(inputs: Standard_Room_Guest_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гостевая`)
};

export const standard_room_gym = /** @type {(inputs: Standard_Room_GymInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Спортзал`)
};

export const standard_room_hallway = /** @type {(inputs: Standard_Room_HallwayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Коридор`)
};

export const standard_room_home_office = /** @type {(inputs: Standard_Room_Home_OfficeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Домашний кабинет`)
};

export const standard_room_home_theater = /** @type {(inputs: Standard_Room_Home_TheaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Домашний кинотеатр`)
};

export const standard_room_kitchen = /** @type {(inputs: Standard_Room_KitchenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кухня`)
};

export const standard_room_kitchenette = /** @type {(inputs: Standard_Room_KitchenetteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мини-кухня`)
};

export const standard_room_landing = /** @type {(inputs: Standard_Room_LandingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лестничная площадка`)
};

export const standard_room_laundry_room = /** @type {(inputs: Standard_Room_Laundry_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прачечная`)
};

export const standard_room_library = /** @type {(inputs: Standard_Room_LibraryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Библиотека`)
};

export const standard_room_living_room = /** @type {(inputs: Standard_Room_Living_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Зал`)
};

export const standard_room_lobby = /** @type {(inputs: Standard_Room_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Холл`)
};

export const standard_room_master_bathroom = /** @type {(inputs: Standard_Room_Master_BathroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Основная ванная`)
};

export const standard_room_master_bedroom = /** @type {(inputs: Standard_Room_Master_BedroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Главная спальня`)
};

export const standard_room_media_room = /** @type {(inputs: Standard_Room_Media_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Медиа-комната`)
};

export const standard_room_mudroom = /** @type {(inputs: Standard_Room_MudroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тамбур`)
};

export const standard_room_music_room = /** @type {(inputs: Standard_Room_Music_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Музыкальная комната`)
};

export const standard_room_nursery = /** @type {(inputs: Standard_Room_NurseryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната младенца`)
};

export const standard_room_office = /** @type {(inputs: Standard_Room_OfficeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кабинет`)
};

export const standard_room_pantry = /** @type {(inputs: Standard_Room_PantryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кладовая для продуктов`)
};

export const standard_room_parking = /** @type {(inputs: Standard_Room_ParkingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Парковка`)
};

export const standard_room_patio = /** @type {(inputs: Standard_Room_PatioInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Патио`)
};

export const standard_room_playroom = /** @type {(inputs: Standard_Room_PlayroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Детская игровая`)
};

export const standard_room_pool = /** @type {(inputs: Standard_Room_PoolInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Бассейн`)
};

export const standard_room_porch = /** @type {(inputs: Standard_Room_PorchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Крыльцо`)
};

export const standard_room_powder_room = /** @type {(inputs: Standard_Room_Powder_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гостевой туалет`)
};

export const standard_room_reception = /** @type {(inputs: Standard_Room_ReceptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Приёмная`)
};

export const standard_room_roof = /** @type {(inputs: Standard_Room_RoofInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Крыша`)
};

export const standard_room_sauna = /** @type {(inputs: Standard_Room_SaunaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сауна`)
};

export const standard_room_server_room = /** @type {(inputs: Standard_Room_Server_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверная`)
};

export const standard_room_shed = /** @type {(inputs: Standard_Room_ShedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сарай`)
};

export const standard_room_shower_room = /** @type {(inputs: Standard_Room_Shower_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Душевая`)
};

export const standard_room_spa = /** @type {(inputs: Standard_Room_SpaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Спа`)
};

export const standard_room_staircase = /** @type {(inputs: Standard_Room_StaircaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лестница`)
};

export const standard_room_storage_room = /** @type {(inputs: Standard_Room_Storage_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Кладовая`)
};

export const standard_room_studio = /** @type {(inputs: Standard_Room_StudioInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Студия`)
};

export const standard_room_study = /** @type {(inputs: Standard_Room_StudyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Рабочая комната`)
};

export const standard_room_sunroom = /** @type {(inputs: Standard_Room_SunroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Солнечная комната`)
};

export const standard_room_terrace = /** @type {(inputs: Standard_Room_TerraceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Терраса`)
};

export const standard_room_toilet = /** @type {(inputs: Standard_Room_ToiletInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Туалет`)
};

export const standard_room_utility_room = /** @type {(inputs: Standard_Room_Utility_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Хозяйственная комната`)
};

export const standard_room_waiting_room = /** @type {(inputs: Standard_Room_Waiting_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Зал ожидания`)
};

export const standard_room_walk_in_closet = /** @type {(inputs: Standard_Room_Walk_In_ClosetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гардеробная комната`)
};

export const standard_room_wardrobe = /** @type {(inputs: Standard_Room_WardrobeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Гардероб`)
};

export const standard_room_workshop = /** @type {(inputs: Standard_Room_WorkshopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мастерская`)
};

export const state_absent = /** @type {(inputs: State_AbsentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет присутствия`)
};

export const state_active = /** @type {(inputs: State_ActiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активно`)
};

export const state_available = /** @type {(inputs: State_AvailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доступно`)
};

export const state_battery = /** @type {(inputs: State_BatteryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Батарея ${i?.percent}`)
};

export const state_clear = /** @type {(inputs: State_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Свободно`)
};

export const state_climate_target = /** @type {(inputs: State_Climate_TargetInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Заданная температура: ${i?.temperature}`)
};

export const state_closed = /** @type {(inputs: State_ClosedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрыто`)
};

export const state_inactive = /** @type {(inputs: State_InactiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неактивно`)
};

export const state_light_on_brightness = /** @type {(inputs: State_Light_On_BrightnessInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Включено · ${i?.percent}`)
};

export const state_motion_detected = /** @type {(inputs: State_Motion_DetectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обнаружено движение`)
};

export const state_no_data = /** @type {(inputs: State_No_DataInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет данных`)
};

export const state_no_motion = /** @type {(inputs: State_No_MotionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет движения`)
};

export const state_occupied = /** @type {(inputs: State_OccupiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Занято`)
};

export const state_off = /** @type {(inputs: State_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выключено`)
};

export const state_on = /** @type {(inputs: State_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено`)
};

export const state_open = /** @type {(inputs: State_OpenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Открыто`)
};

export const state_plug_power = /** @type {(inputs: State_Plug_PowerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.state} · ${i?.power}`)
};

export const state_present = /** @type {(inputs: State_PresentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Присутствует`)
};

export const state_unavailable = /** @type {(inputs: State_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недоступно`)
};

export const state_unknown = /** @type {(inputs: State_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неизвестно`)
};

export const static_app_description = /** @type {(inputs: Static_App_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Домашняя панель автоматизации`)
};

export const target_cap_dimming = /** @type {(inputs: Target_Cap_DimmingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Регулировка яркости`)
};

export const target_cap_full_color = /** @type {(inputs: Target_Cap_Full_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Полный цвет`)
};

export const target_cap_switchable = /** @type {(inputs: Target_Cap_SwitchableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переключаемое`)
};

export const target_cap_tunable_white = /** @type {(inputs: Target_Cap_Tunable_WhiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Настраиваемый белый`)
};

export const target_connector_and = /** @type {(inputs: Target_Connector_AndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`и`)
};

export const target_connector_or = /** @type {(inputs: Target_Connector_OrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`или`)
};

export const target_device_count = /** @type {(inputs: Target_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} устройство`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} устройства`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} устройств`);
	return /** @type {LocalizedString} */ (`${i?.count} устройства`)
	
};

export const target_done_rule = /** @type {(inputs: Target_Done_RuleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Готово — добавить правило (Enter)`)
};

export const target_no_matches = /** @type {(inputs: Target_No_MatchesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Совпадений нет`)
};

export const target_op_excludes = /** @type {(inputs: Target_Op_ExcludesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`не включает`)
};

export const target_op_includes = /** @type {(inputs: Target_Op_IncludesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`включает`)
};

export const target_op_includes_any = /** @type {(inputs: Target_Op_Includes_AnyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`включает хотя бы один из`)
};

export const target_op_includes_none = /** @type {(inputs: Target_Op_Includes_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`не включает ни одного из`)
};

export const target_op_is = /** @type {(inputs: Target_Op_IsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`равно`)
};

export const target_op_is_not = /** @type {(inputs: Target_Op_Is_NotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`не является`)
};

export const target_op_is_not_one_of = /** @type {(inputs: Target_Op_Is_Not_One_OfInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`не является одним из`)
};

export const target_op_is_one_of = /** @type {(inputs: Target_Op_Is_One_OfInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`является одним из`)
};

export const target_placeholder_add_rule = /** @type {(inputs: Target_Placeholder_Add_RuleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить правило...`)
};

export const target_placeholder_connector = /** @type {(inputs: Target_Placeholder_ConnectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`и/или...`)
};

export const target_placeholder_field = /** @type {(inputs: Target_Placeholder_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`поле...`)
};

export const target_placeholder_includes = /** @type {(inputs: Target_Placeholder_IncludesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включает...`)
};

export const target_placeholder_operator = /** @type {(inputs: Target_Placeholder_OperatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Является/не является...`)
};

export const target_placeholder_value = /** @type {(inputs: Target_Placeholder_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`значение…`)
};

export const target_remove_rule = /** @type {(inputs: Target_Remove_RuleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить правило`)
};

export const target_removed = /** @type {(inputs: Target_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} (удалено)`)
};

export const target_subject_device = /** @type {(inputs: Target_Subject_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const target_subject_device_role = /** @type {(inputs: Target_Subject_Device_RoleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Роль устройства`)
};

export const target_subject_device_type = /** @type {(inputs: Target_Subject_Device_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип устройства`)
};

export const target_subject_group = /** @type {(inputs: Target_Subject_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Группа`)
};

export const target_subject_reported = /** @type {(inputs: Target_Subject_ReportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Передаёт данные`)
};

export const target_subject_room = /** @type {(inputs: Target_Subject_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Комната`)
};

export const target_subject_writable = /** @type {(inputs: Target_Subject_WritableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Можно установить`)
};

export const target_type_filter = /** @type {(inputs: Target_Type_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип фильтра…`)
};

export const temperature_picker_aria = /** @type {(inputs: Temperature_Picker_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цветовая температура: от тёплого света к холодному`)
};

export const time_hours_ago = /** @type {(inputs: Time_Hours_AgoInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} ч назад`)
};

export const time_just_now = /** @type {(inputs: Time_Just_NowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прямо сейчас`)
};

export const time_minutes_ago = /** @type {(inputs: Time_Minutes_AgoInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} мин. назад`)
};

export const translation_card = /** @type {(inputs: Translation_CardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перевод`)
};

export const translation_default_about = /** @type {(inputs: Translation_Default_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О языке содержимого по умолчанию`)
};

export const translation_default_help = /** @type {(inputs: Translation_Default_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Задаёт исходный язык для новых объектов. Существующие названия не изменяются.`)
};

export const translation_default_language = /** @type {(inputs: Translation_Default_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Язык контента по умолчанию`)
};

export const translation_names = /** @type {(inputs: Translation_NamesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переводы`)
};

export const translation_source_language = /** @type {(inputs: Translation_Source_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Исходный язык`)
};

export const translation_standard_rooms = /** @type {(inputs: Translation_Standard_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перевод стандартных названий комнат`)
};

export const translation_standard_rooms_about = /** @type {(inputs: Translation_Standard_Rooms_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О переводе названий комнат`)
};

export const translation_standard_rooms_help = /** @type {(inputs: Translation_Standard_Rooms_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Распознанные стандартные названия переводятся по возможности. Пользовательские названия остаются без изменений.`)
};

export const tuya_access_id = /** @type {(inputs: Tuya_Access_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор доступа / Client ID`)
};

export const tuya_access_secret = /** @type {(inputs: Tuya_Access_SecretInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Секрет доступа / Секрет клиента`)
};

export const tuya_cloud_services = /** @type {(inputs: Tuya_Cloud_ServicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Управление облачными сервисами Tuya`)
};

export const tuya_cloud_step_account = /** @type {(inputs: Tuya_Cloud_Step_AccountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В проекте откройте Devices → Link App Account. Добавьте аккаунт и отсканируйте QR-код в приложении.`)
};

export const tuya_cloud_step_app = /** @type {(inputs: Tuya_Cloud_Step_AppInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавьте устройство в Tuya Smart или Smart Life в той же сети, что и Hive.`)
};

export const tuya_cloud_step_keys = /** @type {(inputs: Tuya_Cloud_Step_KeysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопируйте Access ID и Access Secret из Overview. Выберите соответствующий регион в Hive, включите Tuya и сохраните настройки.`)
};

export const tuya_cloud_step_managed = /** @type {(inputs: Tuya_Cloud_Step_ManagedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопируйте Access ID из Overview. Выберите соответствующий регион в Hive, включите Tuya и сохраните настройки.`)
};

export const tuya_cloud_step_project = /** @type {(inputs: Tuya_Cloud_Step_ProjectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создайте проект Smart Home на Tuya Developer Platform. Выберите центр обработки данных для своего аккаунта.`)
};

export const tuya_local_control = /** @type {(inputs: Tuya_Local_ControlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive использует Tuya Cloud для поиска устройств и обновления ключей. Когда срок действия плана истечёт, устройствами с действующими ключами можно будет управлять локально.`)
};

export const tuya_region = /** @type {(inputs: Tuya_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Регион`)
};

export const tuya_region_cn = /** @type {(inputs: Tuya_Region_CnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Китай`)
};

export const tuya_region_eu = /** @type {(inputs: Tuya_Region_EuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Центральный ЕС`)
};

export const tuya_region_in = /** @type {(inputs: Tuya_Region_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Индия`)
};

export const tuya_region_us = /** @type {(inputs: Tuya_Region_UsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`США`)
};

export const tuya_save_failed = /** @type {(inputs: Tuya_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить конфигурацию Tuya.`)
};

export const tuya_secret_keep = /** @type {(inputs: Tuya_Secret_KeepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Секрет задан. Оставьте поле пустым, чтобы сохранить его`)
};

export const tuya_select_region = /** @type {(inputs: Tuya_Select_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать регион`)
};

export const users_cannot_delete_self = /** @type {(inputs: Users_Cannot_Delete_SelfInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вы не можете удалить себя`)
};

export const users_column_expires = /** @type {(inputs: Users_Column_ExpiresInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Срок доступа`)
};

export const users_column_name = /** @type {(inputs: Users_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const users_column_type = /** @type {(inputs: Users_Column_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

export const users_column_username = /** @type {(inputs: Users_Column_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя пользователя`)
};

export const users_create = /** @type {(inputs: Users_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать пользователя`)
};

export const users_create_description = /** @type {(inputs: Users_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Каждый пользователь получает полный административный доступ.`)
};

export const users_create_failed = /** @type {(inputs: Users_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать пользователя.`)
};

export const users_create_short = /** @type {(inputs: Users_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать`)
};

export const users_creating = /** @type {(inputs: Users_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание...`)
};

export const users_delete_description = /** @type {(inputs: Users_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Пользователь ${i?.name} будет удалён без возможности восстановления. Созданные им сцены, автоматизации, группы и комнаты сохранятся без указания автора.`)
};

export const users_delete_failed = /** @type {(inputs: Users_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить пользователя.`)
};

export const users_delete_many_description = /** @type {(inputs: Users_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбранные учётные записи будут удалены. Ресурсы, созданные пользователями, сохранятся без указания автора.`)
};

export const users_delete_many_failed = /** @type {(inputs: Users_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить учётные записи.`)
};

export const users_delete_many_title = /** @type {(inputs: Users_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} учётную запись?`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} учётные записи?`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} учётных записей?`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} учётной записи?`)
	
};

export const users_delete_title = /** @type {(inputs: Users_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить пользователя`)
};

export const users_deleted = /** @type {(inputs: Users_DeletedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Пользователь ${i?.name} удалён`)
};

export const users_deleted_count = /** @type {(inputs: Users_Deleted_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалена ${i?.count} учётная запись`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалены ${i?.count} учётные записи`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалено ${i?.count} учётных записей`);
	return /** @type {LocalizedString} */ (`Удалено ${i?.count} учётной записи`)
	
};

export const users_deleting = /** @type {(inputs: Users_DeletingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удаление...`)
};

export const users_display_name = /** @type {(inputs: Users_Display_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отображаемое имя`)
};

export const users_loading_accounts = /** @type {(inputs: Users_Loading_AccountsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка пользователей и гостей...`)
};

export const users_new_password = /** @type {(inputs: Users_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новый пароль`)
};

export const users_no_account_match = /** @type {(inputs: Users_No_Account_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подходящие пользователи или гости не найдены.`)
};

export const users_password_reset = /** @type {(inputs: Users_Password_ResetInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сброс пароля для ${i?.name}`)
};

export const users_reset_description = /** @type {(inputs: Users_Reset_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Установите временный пароль для ${i?.name}. Все сеансы пользователя завершатся, а все его ключи доступа будут удалены.`)
};

export const users_reset_failed = /** @type {(inputs: Users_Reset_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сбросить пароль.`)
};

export const users_reset_password = /** @type {(inputs: Users_Reset_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбросить пароль`)
};

export const users_saving = /** @type {(inputs: Users_SavingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранение…`)
};

export const users_search_accounts = /** @type {(inputs: Users_Search_AccountsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск среди пользователей и гостей...`)
};

export const users_type = /** @type {(inputs: Users_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пользователь`)
};

export const value_abnormal = /** @type {(inputs: Value_AbnormalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Аномальный`)
};

export const value_auto = /** @type {(inputs: Value_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Авто`)
};

export const value_back = /** @type {(inputs: Value_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Назад`)
};

export const value_both = /** @type {(inputs: Value_BothInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Оба`)
};

export const value_cool = /** @type {(inputs: Value_CoolInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Охлаждение`)
};

export const value_down = /** @type {(inputs: Value_DownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вниз`)
};

export const value_dry = /** @type {(inputs: Value_DryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Осушение`)
};

export const value_false = /** @type {(inputs: Value_FalseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ложь`)
};

export const value_fan = /** @type {(inputs: Value_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вентилятор`)
};

export const value_fan_only = /** @type {(inputs: Value_Fan_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Только вентилятор`)
};

export const value_front = /** @type {(inputs: Value_FrontInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Передний`)
};

export const value_heat = /** @type {(inputs: Value_HeatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обогрев`)
};

export const value_high = /** @type {(inputs: Value_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Высокий`)
};

export const value_left = /** @type {(inputs: Value_LeftInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Левый`)
};

export const value_low = /** @type {(inputs: Value_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Низкий`)
};

export const value_mid = /** @type {(inputs: Value_MidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Средний`)
};

export const value_normal = /** @type {(inputs: Value_NormalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нормальный`)
};

export const value_right = /** @type {(inputs: Value_RightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Правый`)
};

export const value_tilt = /** @type {(inputs: Value_TiltInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Наклон`)
};

export const value_true = /** @type {(inputs: Value_TrueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Истина`)
};

export const value_up = /** @type {(inputs: Value_UpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вверх`)
};

export const vibe_build_failed = /** @type {(inputs: Vibe_Build_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать эту атмосферу.`)
};

export const vibe_building = /** @type {(inputs: Vibe_BuildingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание…`)
};

export const vibe_category_atmosphere = /** @type {(inputs: Vibe_Category_AtmosphereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Атмосфера`)
};

export const vibe_category_nature = /** @type {(inputs: Vibe_Category_NatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Природа`)
};

export const vibe_category_unknown = /** @type {(inputs: Vibe_Category_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.id}`)
};

export const vibe_category_whites = /** @type {(inputs: Vibe_Category_WhitesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Бесцветные`)
};

export const vibe_choices_failed = /** @type {(inputs: Vibe_Choices_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить следующие варианты.`)
};

export const vibe_choices_round = /** @type {(inputs: Vibe_Choices_RoundInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Коллекция, этап ${i?.round}`)
};

export const vibe_choose_closest = /** @type {(inputs: Vibe_Choose_ClosestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбор подходящего варианта`)
};

export const vibe_choose_photo = /** @type {(inputs: Vibe_Choose_PhotoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбрать фотографию`)
};

export const vibe_colors = /** @type {(inputs: Vibe_ColorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цвета`)
};

export const vibe_domain_full_color = /** @type {(inputs: Vibe_Domain_Full_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Цветной`)
};

export const vibe_domain_white_ambience = /** @type {(inputs: Vibe_Domain_White_AmbienceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дневная атмосфера`)
};

export const vibe_gallery = /** @type {(inputs: Vibe_GalleryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Галерея`)
};

export const vibe_guide_amber = /** @type {(inputs: Vibe_Guide_AmberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Янтарь`)
};

export const vibe_guide_balanced = /** @type {(inputs: Vibe_Guide_BalancedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбалансированный`)
};

export const vibe_guide_brighter = /** @type {(inputs: Vibe_Guide_BrighterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ярче`)
};

export const vibe_guide_candlelight = /** @type {(inputs: Vibe_Guide_CandlelightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`При свечах`)
};

export const vibe_guide_cool = /** @type {(inputs: Vibe_Guide_CoolInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прохладный`)
};

export const vibe_guide_cooler = /** @type {(inputs: Vibe_Guide_CoolerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Холоднее`)
};

export const vibe_guide_daylight = /** @type {(inputs: Vibe_Guide_DaylightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дневной свет`)
};

export const vibe_guide_ember = /** @type {(inputs: Vibe_Guide_EmberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уголёк`)
};

export const vibe_guide_gold = /** @type {(inputs: Vibe_Guide_GoldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Золото`)
};

export const vibe_guide_indigo = /** @type {(inputs: Vibe_Guide_IndigoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Индиго`)
};

export const vibe_guide_lagoon = /** @type {(inputs: Vibe_Guide_LagoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лагуна`)
};

export const vibe_guide_leaf = /** @type {(inputs: Vibe_Guide_LeafInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лист`)
};

export const vibe_guide_meadow = /** @type {(inputs: Vibe_Guide_MeadowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Луг`)
};

export const vibe_guide_mint = /** @type {(inputs: Vibe_Guide_MintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мятный`)
};

export const vibe_guide_neutral = /** @type {(inputs: Vibe_Guide_NeutralInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нейтральный`)
};

export const vibe_guide_orchid = /** @type {(inputs: Vibe_Guide_OrchidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Орхидея`)
};

export const vibe_guide_rose = /** @type {(inputs: Vibe_Guide_RoseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Роза`)
};

export const vibe_guide_sky = /** @type {(inputs: Vibe_Guide_SkyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Небо`)
};

export const vibe_guide_softer = /** @type {(inputs: Vibe_Guide_SofterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мягче`)
};

export const vibe_guide_unknown = /** @type {(inputs: Vibe_Guide_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбор ${i?.id}`)
};

export const vibe_guide_violet = /** @type {(inputs: Vibe_Guide_VioletInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фиолетовый`)
};

export const vibe_guide_warm = /** @type {(inputs: Vibe_Guide_WarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тёплый`)
};

export const vibe_guide_warmer = /** @type {(inputs: Vibe_Guide_WarmerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Теплее`)
};

export const vibe_guided = /** @type {(inputs: Vibe_GuidedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Коллекция`)
};

export const vibe_load_failed = /** @type {(inputs: Vibe_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить галерею освещения.`)
};

export const vibe_loading_choices = /** @type {(inputs: Vibe_Loading_ChoicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка вариантов`)
};

export const vibe_photo = /** @type {(inputs: Vibe_PhotoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фото`)
};

export const vibe_photo_failed = /** @type {(inputs: Vibe_Photo_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось прочитать фото. Выберите другое изображение.`)
};

export const vibe_preset_aurora_haze = /** @type {(inputs: Vibe_Preset_Aurora_HazeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дымка сияния`)
};

export const vibe_preset_candlelight = /** @type {(inputs: Vibe_Preset_CandlelightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`При свечах`)
};

export const vibe_preset_cool_morning = /** @type {(inputs: Vibe_Preset_Cool_MorningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прохладное утро`)
};

export const vibe_preset_ember_hearth = /** @type {(inputs: Vibe_Preset_Ember_HearthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тлеющий очаг`)
};

export const vibe_preset_forest_canopy = /** @type {(inputs: Vibe_Preset_Forest_CanopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лесной полог`)
};

export const vibe_preset_neutral_focus = /** @type {(inputs: Vibe_Preset_Neutral_FocusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нейтральный фокус`)
};

export const vibe_preset_night_sky = /** @type {(inputs: Vibe_Preset_Night_SkyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ночное небо`)
};

export const vibe_preset_ocean_drift = /** @type {(inputs: Vibe_Preset_Ocean_DriftInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Океанский дрейф`)
};

export const vibe_preset_sunset_glow = /** @type {(inputs: Vibe_Preset_Sunset_GlowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закатное сияние`)
};

export const vibe_preset_unknown = /** @type {(inputs: Vibe_Preset_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Предустановка ${i?.id}`)
};

export const vibe_preset_warm_evening = /** @type {(inputs: Vibe_Preset_Warm_EveningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тёплый вечер`)
};

export const vibe_preview_aria_empty = /** @type {(inputs: Vibe_Preview_Aria_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предпросмотр освещения`)
};

export const vibe_preview_aria_swatches = /** @type {(inputs: Vibe_Preview_Aria_SwatchesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Предпросмотр освещения с ${i?.count} основным цветом`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Предпросмотр освещения с ${i?.count} основными цветами`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Предпросмотр освещения с ${i?.count} основными цветами`);
	return /** @type {LocalizedString} */ (`Предпросмотр освещения с ${i?.count} основного цвета`)
	
};

export const vibe_replace_photo = /** @type {(inputs: Vibe_Replace_PhotoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заменить фото`)
};

export const vibe_source_gallery_detail = /** @type {(inputs: Vibe_Source_Gallery_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Начните с выбора настроения освещения.`)
};

export const vibe_source_guided_detail = /** @type {(inputs: Vibe_Source_Guided_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создайте атмосферу, выбрав от трёх до пяти вариантов.`)
};

export const vibe_source_individual = /** @type {(inputs: Vibe_Source_IndividualInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Индивидуальные светильники`)
};

export const vibe_source_individual_detail = /** @type {(inputs: Vibe_Source_Individual_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбирайте конкретные состояния ламп и устройств.`)
};

export const vibe_source_photo_detail = /** @type {(inputs: Vibe_Source_Photo_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Превратите фото в цветовую сцену.`)
};

export const vibe_use = /** @type {(inputs: Vibe_UseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использовать эту атмосферу`)
};

export const vibe_whites = /** @type {(inputs: Vibe_WhitesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Бесцветные`)
};

export const webhooks_accept_requests = /** @type {(inputs: Webhooks_Accept_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Принимать входящие запросы`)
};

export const webhooks_automation_count = /** @type {(inputs: Webhooks_Automation_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} автоматизация`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`${i?.count} автоматизации`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`${i?.count} автоматизаций`);
	return /** @type {LocalizedString} */ (`${i?.count} автоматизации`)
	
};

export const webhooks_body_copied = /** @type {(inputs: Webhooks_Body_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тело запроса скопировано`)
};

export const webhooks_body_unavailable = /** @type {(inputs: Webhooks_Body_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тело этого запроса недоступно.`)
};

export const webhooks_column_automations = /** @type {(inputs: Webhooks_Column_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используется в`)
};

export const webhooks_column_created_by = /** @type {(inputs: Webhooks_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автор`)
};

export const webhooks_column_last_request = /** @type {(inputs: Webhooks_Column_Last_RequestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний запрос`)
};

export const webhooks_column_name = /** @type {(inputs: Webhooks_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя`)
};

export const webhooks_content = /** @type {(inputs: Webhooks_ContentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Содержимое`)
};

export const webhooks_copy_body = /** @type {(inputs: Webhooks_Copy_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать тело запроса`)
};

export const webhooks_copy_url = /** @type {(inputs: Webhooks_Copy_UrlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать URL вебхука`)
};

export const webhooks_create = /** @type {(inputs: Webhooks_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать вебхук`)
};

export const webhooks_create_description = /** @type {(inputs: Webhooks_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создайте конечную точку для одного логического внешнего события.`)
};

export const webhooks_create_failed = /** @type {(inputs: Webhooks_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось создать вебхук.`)
};

export const webhooks_create_first = /** @type {(inputs: Webhooks_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать первый вебхук`)
};

export const webhooks_create_short = /** @type {(inputs: Webhooks_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать`)
};

export const webhooks_creating = /** @type {(inputs: Webhooks_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создание...`)
};

export const webhooks_delete_description = /** @type {(inputs: Webhooks_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}»? Это действие нельзя отменить.`)
};

export const webhooks_delete_failed = /** @type {(inputs: Webhooks_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить вебхук.`)
};

export const webhooks_delete_many_failed = /** @type {(inputs: Webhooks_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось удалить вебхуки.`)
};

export const webhooks_delete_many_title = /** @type {(inputs: Webhooks_Delete_Many_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить вебхуки`)
};

export const webhooks_delete_many_with_history = /** @type {(inputs: Webhooks_Delete_Many_With_HistoryInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("ru", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Удалить ${i?.count} вебхук и историю их доставок? Это действие нельзя отменить.`);
	if (countPlural === "few") return /** @type {LocalizedString} */ (`Удалить ${i?.count} вебхука и историю их доставок? Это действие нельзя отменить.`);
	if (countPlural === "many") return /** @type {LocalizedString} */ (`Удалить ${i?.count} вебхуков и историю их доставок? Это действие нельзя отменить.`);
	return /** @type {LocalizedString} */ (`Удалить ${i?.count} вебхука и историю их доставок? Это действие нельзя отменить.`)
	
};

export const webhooks_delete_named = /** @type {(inputs: Webhooks_Delete_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить ${i?.name}`)
};

export const webhooks_delete_title = /** @type {(inputs: Webhooks_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить вебхук`)
};

export const webhooks_delete_used_kept = /** @type {(inputs: Webhooks_Delete_Used_KeptInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Некоторые вебхуки используются автоматизациями и были сохранены.`)
};

export const webhooks_delete_with_history = /** @type {(inputs: Webhooks_Delete_With_HistoryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Удалить «${i?.name}» и историю его доставок? Это действие нельзя отменить.`)
};

export const webhooks_detail_fallback = /** @type {(inputs: Webhooks_Detail_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхук`)
};

export const webhooks_disable_named = /** @type {(inputs: Webhooks_Disable_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Отключить ${i?.name}`)
};

export const webhooks_disabled = /** @type {(inputs: Webhooks_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключено`)
};

export const webhooks_done = /** @type {(inputs: Webhooks_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Готово`)
};

export const webhooks_duration = /** @type {(inputs: Webhooks_DurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продолжительность`)
};

export const webhooks_edit_named = /** @type {(inputs: Webhooks_Edit_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Редактировать ${i?.name}`)
};

export const webhooks_empty = /** @type {(inputs: Webhooks_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет вебхуков`)
};

export const webhooks_enable_named = /** @type {(inputs: Webhooks_Enable_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Включить ${i?.name}`)
};

export const webhooks_enabled = /** @type {(inputs: Webhooks_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включено`)
};

export const webhooks_filter_status = /** @type {(inputs: Webhooks_Filter_StatusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Статус`)
};

export const webhooks_filter_usage = /** @type {(inputs: Webhooks_Filter_UsageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использование`)
};

export const webhooks_headers = /** @type {(inputs: Webhooks_HeadersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заголовки`)
};

export const webhooks_latest_count = /** @type {(inputs: Webhooks_Latest_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последние: ${i?.count}`)
};

export const webhooks_name = /** @type {(inputs: Webhooks_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Название вебхука`)
};

export const webhooks_no_automations = /** @type {(inputs: Webhooks_No_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ни одна автоматизация не использует этот вебхук.`)
};

export const webhooks_no_content_type = /** @type {(inputs: Webhooks_No_Content_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип контента`)
};

export const webhooks_no_match = /** @type {(inputs: Webhooks_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет вебхуков, соответствующих вашим фильтрам.`)
};

export const webhooks_no_requests = /** @type {(inputs: Webhooks_No_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет запросов`)
};

export const webhooks_not_found = /** @type {(inputs: Webhooks_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхук не найден.`)
};

export const webhooks_outcome_accepted = /** @type {(inputs: Webhooks_Outcome_AcceptedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Принято`)
};

export const webhooks_outcome_disabled = /** @type {(inputs: Webhooks_Outcome_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отключено`)
};

export const webhooks_outcome_invalid_json = /** @type {(inputs: Webhooks_Outcome_Invalid_JsonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Некорректный JSON`)
};

export const webhooks_outcome_rate_limited = /** @type {(inputs: Webhooks_Outcome_Rate_LimitedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Превышен лимит`)
};

export const webhooks_outcome_too_large = /** @type {(inputs: Webhooks_Outcome_Too_LargeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Слишком большой`)
};

export const webhooks_outcome_unknown = /** @type {(inputs: Webhooks_Outcome_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Неизвестно (${i?.outcome})`)
};

export const webhooks_query_keys = /** @type {(inputs: Webhooks_Query_KeysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Параметры запроса`)
};

export const webhooks_received = /** @type {(inputs: Webhooks_ReceivedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Получено`)
};

export const webhooks_recent_requests = /** @type {(inputs: Webhooks_Recent_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Недавние запросы`)
};

export const webhooks_request_body = /** @type {(inputs: Webhooks_Request_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тело запроса`)
};

export const webhooks_request_id = /** @type {(inputs: Webhooks_Request_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ID запроса`)
};

export const webhooks_requests = /** @type {(inputs: Webhooks_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запросы`)
};

export const webhooks_result = /** @type {(inputs: Webhooks_ResultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Результат`)
};

export const webhooks_rotate_description = /** @type {(inputs: Webhooks_Rotate_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Текущий URL немедленно перестанет работать. Новый URL будет показан один раз.`)
};

export const webhooks_rotate_failed = /** @type {(inputs: Webhooks_Rotate_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сменить URL вебхука.`)
};

export const webhooks_rotate_short = /** @type {(inputs: Webhooks_Rotate_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сменить`)
};

export const webhooks_rotate_title = /** @type {(inputs: Webhooks_Rotate_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сменить URL вебхука`)
};

export const webhooks_rotate_url = /** @type {(inputs: Webhooks_Rotate_UrlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сменить URL`)
};

export const webhooks_save_failed = /** @type {(inputs: Webhooks_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить вебхук.`)
};

export const webhooks_search = /** @type {(inputs: Webhooks_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск вебхуков…`)
};

export const webhooks_search_automations = /** @type {(inputs: Webhooks_Search_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск автоматизаций…`)
};

export const webhooks_size = /** @type {(inputs: Webhooks_SizeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Размер`)
};

export const webhooks_source_ip = /** @type {(inputs: Webhooks_Source_IpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP-адрес источника`)
};

export const webhooks_title = /** @type {(inputs: Webhooks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вебхуки`)
};

export const webhooks_unused = /** @type {(inputs: Webhooks_UnusedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не используется`)
};

export const webhooks_update_failed = /** @type {(inputs: Webhooks_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить вебхук.`)
};

export const webhooks_url_once = /** @type {(inputs: Webhooks_Url_OnceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Этот URL показан один раз. Сохраните его перед закрытием.`)
};

export const webhooks_url_title = /** @type {(inputs: Webhooks_Url_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`URL вебхука`)
};

export const webhooks_used = /** @type {(inputs: Webhooks_UsedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используется`)
};

export const webhooks_used_by = /** @type {(inputs: Webhooks_Used_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используется в`)
};

export const webhooks_used_by_automation = /** @type {(inputs: Webhooks_Used_By_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используется автоматизацией`)
};

export const webhooks_user_agent = /** @type {(inputs: Webhooks_User_AgentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Браузер или клиент`)
};

export const webhooks_validation_name = /** @type {(inputs: Webhooks_Validation_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите имя`)
};

export const webhooks_validation_request_count = /** @type {(inputs: Webhooks_Validation_Request_CountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите не менее 1 запроса`)
};

export const webhooks_validation_window = /** @type {(inputs: Webhooks_Validation_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используйте не менее 1 миллисекунды`)
};

export const webhooks_view_body = /** @type {(inputs: Webhooks_View_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Просмотреть тело запроса`)
};

export const webhooks_window_ms = /** @type {(inputs: Webhooks_Window_MsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Окно (мс)`)
};

export const zigbee_adapter = /** @type {(inputs: Zigbee_AdapterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Адаптер`)
};

export const zigbee_address_vendor = /** @type {(inputs: Zigbee_Address_VendorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Производитель по адресу`)
};

export const zigbee_battery_type = /** @type {(inputs: Zigbee_Battery_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип батареи`)
};

export const zigbee_broker_address = /** @type {(inputs: Zigbee_Broker_AddressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Адрес брокера`)
};

export const zigbee_broker_ip = /** @type {(inputs: Zigbee_Broker_IpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Hive подключится к адресу ${i?.address}.`)
};

export const zigbee_broker_no_response = /** @type {(inputs: Zigbee_Broker_No_ResponseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет ответа. Проверьте адрес брокера.`)
};

export const zigbee_brokers_empty = /** @type {(inputs: Zigbee_Brokers_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Брокеры не найдены. Введите адрес брокера вручную.`)
};

export const zigbee_brokers_unavailable = /** @type {(inputs: Zigbee_Brokers_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Автопоиск недоступен. Введите адрес брокера вручную.`)
};

export const zigbee_channel = /** @type {(inputs: Zigbee_ChannelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Канал`)
};

export const zigbee_command_traffic = /** @type {(inputs: Zigbee_Command_TrafficInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Командный трафик`)
};

export const zigbee_command_traffic_about = /** @type {(inputs: Zigbee_Command_Traffic_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О командном трафике`)
};

export const zigbee_command_traffic_help = /** @type {(inputs: Zigbee_Command_Traffic_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интерактивный трафик включает управление, автоматизации и применение сцен. Непрерывный трафик поддерживает движение сцен и уступает ожидающим интерактивным командам.`)
};

export const zigbee_commit = /** @type {(inputs: Zigbee_CommitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Коммит`)
};

export const zigbee_config_save_failed = /** @type {(inputs: Zigbee_Config_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить конфигурацию Zigbee2MQTT.`)
};

export const zigbee_connect_step_availability = /** @type {(inputs: Zigbee_Connect_Step_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включите отслеживание доступности устройств в Zigbee2MQTT. Затем включите интеграцию в Hive и сохраните настройки.`)
};

export const zigbee_connect_step_broker = /** @type {(inputs: Zigbee_Connect_Step_BrokerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите адрес и порт MQTT-брокера, к которому подключён Zigbee2MQTT.`)
};

export const zigbee_connect_step_registry = /** @type {(inputs: Zigbee_Connect_Step_RegistryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используйте базовый топик zigbee2mqtt в Zigbee2MQTT, чтобы Hive мог найти ваши устройства.`)
};

export const zigbee_continuous_rate = /** @type {(inputs: Zigbee_Continuous_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Непрерывные команды в секунду`)
};

export const zigbee_continuous_rate_about = /** @type {(inputs: Zigbee_Continuous_Rate_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О непрерывной командной скорости`)
};

export const zigbee_continuous_rate_help = /** @type {(inputs: Zigbee_Continuous_Rate_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Фоновые обновления поддерживают движение сцен и уступают ожидающим интерактивным командам.`)
};

export const zigbee_converters = /** @type {(inputs: Zigbee_ConvertersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Конвертеры`)
};

export const zigbee_coordinator = /** @type {(inputs: Zigbee_CoordinatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Координатор`)
};

export const zigbee_date_code = /** @type {(inputs: Zigbee_Date_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Код даты`)
};

export const zigbee_definition = /** @type {(inputs: Zigbee_DefinitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Определение`)
};

export const zigbee_description = /** @type {(inputs: Zigbee_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Описание`)
};

export const zigbee_device = /** @type {(inputs: Zigbee_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устройство`)
};

export const zigbee_extended_pan_id = /** @type {(inputs: Zigbee_Extended_Pan_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Расширенный PAN-идентификатор`)
};

export const zigbee_find_brokers = /** @type {(inputs: Zigbee_Find_BrokersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Найти брокеры`)
};

export const zigbee_firmware = /** @type {(inputs: Zigbee_FirmwareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Прошивка`)
};

export const zigbee_frontend_url = /** @type {(inputs: Zigbee_Frontend_UrlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`URL интерфейса Zigbee2MQTT`)
};

export const zigbee_frontend_url_help = /** @type {(inputs: Zigbee_Frontend_Url_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Необязательно. Используется для ссылок на Zigbee2MQTT.`)
};

export const zigbee_frontend_url_invalid = /** @type {(inputs: Zigbee_Frontend_Url_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Введите действительный HTTP или HTTPS URL.`)
};

export const zigbee_frontend_url_restricted = /** @type {(inputs: Zigbee_Frontend_Url_RestrictedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Используйте URL HTTP или HTTPS без учётных данных, строки запроса и фрагмента.`)
};

export const zigbee_ieee_address = /** @type {(inputs: Zigbee_Ieee_AddressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IEEE-адрес`)
};

export const zigbee_integration = /** @type {(inputs: Zigbee_IntegrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интеграция`)
};

export const zigbee_interactive_rate = /** @type {(inputs: Zigbee_Interactive_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интерактивные команды в секунду`)
};

export const zigbee_interactive_rate_about = /** @type {(inputs: Zigbee_Interactive_Rate_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Об интерактивной частоте команд`)
};

export const zigbee_interactive_rate_help = /** @type {(inputs: Zigbee_Interactive_Rate_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Команды из элементов управления, автоматизации и применения сцен. Они имеют приоритет над постоянными обновлениями.`)
};

export const zigbee_interview = /** @type {(inputs: Zigbee_InterviewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интервью`)
};

export const zigbee_last_scanned = /** @type {(inputs: Zigbee_Last_ScannedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последнее сканирование: ${i?.time}`)
};

export const zigbee_manufacturer = /** @type {(inputs: Zigbee_ManufacturerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Производитель`)
};

export const zigbee_model = /** @type {(inputs: Zigbee_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модель`)
};

export const zigbee_model_id = /** @type {(inputs: Zigbee_Model_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Идентификатор модели`)
};

export const zigbee_mqtt_topic = /** @type {(inputs: Zigbee_Mqtt_TopicInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MQTT-тема`)
};

export const zigbee_network = /** @type {(inputs: Zigbee_NetworkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сеть`)
};

export const zigbee_network_address = /** @type {(inputs: Zigbee_Network_AddressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сетевой адрес`)
};

export const zigbee_network_role = /** @type {(inputs: Zigbee_Network_RoleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сетевая роль`)
};

export const zigbee_never_scanned = /** @type {(inputs: Zigbee_Never_ScannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сканирование ещё не выполнялось`)
};

export const zigbee_optional = /** @type {(inputs: Zigbee_OptionalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Необязательно`)
};

export const zigbee_ota_progress = /** @type {(inputs: Zigbee_Ota_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.state} · ${i?.progress}`)
};

export const zigbee_ota_version = /** @type {(inputs: Zigbee_Ota_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.state} · ${i?.version}`)
};

export const zigbee_ota_version_progress = /** @type {(inputs: Zigbee_Ota_Version_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.state} · ${i?.version} · ${i?.progress}`)
};

export const zigbee_pan_id = /** @type {(inputs: Zigbee_Pan_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`PAN-идентификатор`)
};

export const zigbee_password = /** @type {(inputs: Zigbee_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароль`)
};

export const zigbee_password_keep = /** @type {(inputs: Zigbee_Password_KeepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароль задан. Оставьте поле пустым, чтобы сохранить его`)
};

export const zigbee_plain_credentials = /** @type {(inputs: Zigbee_Plain_CredentialsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Учётные данные передаются без шифрования.`)
};

export const zigbee_power_source = /** @type {(inputs: Zigbee_Power_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Источник питания`)
};

export const zigbee_rate_continuous_invalid = /** @type {(inputs: Zigbee_Rate_Continuous_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Непрерывная скорость должна составлять от 1 до 10 команд в секунду.`)
};

export const zigbee_rate_interactive_invalid = /** @type {(inputs: Zigbee_Rate_Interactive_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Интерактивная скорость должна составлять от 1 до 50 команд в секунду.`)
};

export const zigbee_rate_order_invalid = /** @type {(inputs: Zigbee_Rate_Order_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Непрерывная скорость не может превышать интерактивную скорость.`)
};

export const zigbee_reconnect_help = /** @type {(inputs: Zigbee_Reconnect_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изменение параметров подключения или расписания сканирования приводит к повторному подключению к брокеру. Частота команд меняется без прерывания подписок устройств.`)
};

export const zigbee_runs_daily_at = /** @type {(inputs: Zigbee_Runs_Daily_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ежедневно в`)
};

export const zigbee_scan_again = /** @type {(inputs: Zigbee_Scan_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Повторить поиск`)
};

export const zigbee_scan_complete = /** @type {(inputs: Zigbee_Scan_CompleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сканирование сети завершено`)
};

export const zigbee_scan_hour = /** @type {(inputs: Zigbee_Scan_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Час сканирования`)
};

export const zigbee_scan_minute = /** @type {(inputs: Zigbee_Scan_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Минута сканирования`)
};

export const zigbee_scan_network = /** @type {(inputs: Zigbee_Scan_NetworkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сканировать сеть`)
};

export const zigbee_scan_start_failed = /** @type {(inputs: Zigbee_Scan_Start_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось запустить сканирование сети.`)
};

export const zigbee_scanning = /** @type {(inputs: Zigbee_ScanningInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сканирование: ${i?.duration} — обычно занимает несколько минут`)
};

export const zigbee_scheduled_scan = /** @type {(inputs: Zigbee_Scheduled_ScanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запланированное сканирование`)
};

export const zigbee_searching = /** @type {(inputs: Zigbee_SearchingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск в сети сервера Hive…`)
};

export const zigbee_secure_credentials = /** @type {(inputs: Zigbee_Secure_CredentialsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`TLS шифрует учётные данные и сообщения.`)
};

export const zigbee_software_build = /** @type {(inputs: Zigbee_Software_BuildInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сборка программного обеспечения`)
};

export const zigbee_support = /** @type {(inputs: Zigbee_SupportInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поддержка`)
};

export const zigbee_topology = /** @type {(inputs: Zigbee_TopologyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Топология сети`)
};

export const zigbee_topology_about = /** @type {(inputs: Zigbee_Topology_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`О сетевой топологии`)
};

export const zigbee_topology_help = /** @type {(inputs: Zigbee_Topology_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сканирование определяет, через какие устройства ретранслируются сообщения, и отображает связи на карте. Оно занимает несколько минут и временно замедляет сеть Zigbee.`)
};

export const zigbee_transport = /** @type {(inputs: Zigbee_TransportInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Транспорт`)
};

export const zigbee_transport_tcp = /** @type {(inputs: Zigbee_Transport_TcpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MQTT (TCP)`)
};

export const zigbee_transport_tls = /** @type {(inputs: Zigbee_Transport_TlsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MQTT через TLS`)
};

export const zigbee_transport_ws = /** @type {(inputs: Zigbee_Transport_WsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`WebSocket (WS)`)
};

export const zigbee_transport_wss = /** @type {(inputs: Zigbee_Transport_WssInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Защищённый WebSocket (WSS)`)
};

export const zigbee_unknown_version = /** @type {(inputs: Zigbee_Unknown_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неизвестная версия`)
};

export const zigbee_username = /** @type {(inputs: Zigbee_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Имя пользователя`)
};

export const zigbee_vendor = /** @type {(inputs: Zigbee_VendorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Изготовитель`)
};
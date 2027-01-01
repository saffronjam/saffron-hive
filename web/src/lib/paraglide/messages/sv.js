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
	return /** @type {LocalizedString} */ (`Avancerad`)
};

export const activity_automation_fired = /** @type {(inputs: Activity_Automation_FiredInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Automatisering körd: ${i?.name}`)
};

export const activity_automation_fired_generic = /** @type {(inputs: Activity_Automation_Fired_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisering körd`)
};

export const activity_command_confirmed = /** @type {(inputs: Activity_Command_ConfirmedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: kommando bekräftat`)
};

export const activity_command_failed = /** @type {(inputs: Activity_Command_FailedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: kommandot misslyckades`)
};

export const activity_command_sent = /** @type {(inputs: Activity_Command_SentInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Kommando skickat till ${i?.name}`)
};

export const activity_device_action = /** @type {(inputs: Activity_Device_ActionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: ${i?.action}`)
};

export const activity_device_action_generic = /** @type {(inputs: Activity_Device_Action_GenericInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} handling`)
};

export const activity_device_added = /** @type {(inputs: Activity_Device_AddedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ny enhet upptäckt: ${i?.name}`)
};

export const activity_device_added_generic = /** @type {(inputs: Activity_Device_Added_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ny enhet upptäckt`)
};

export const activity_device_offline = /** @type {(inputs: Activity_Device_OfflineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} gick offline`)
};

export const activity_device_online = /** @type {(inputs: Activity_Device_OnlineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} kom online`)
};

export const activity_device_removed = /** @type {(inputs: Activity_Device_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Enhet borttagen: ${i?.name}`)
};

export const activity_device_removed_generic = /** @type {(inputs: Activity_Device_Removed_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten har tagits bort`)
};

export const activity_device_state_changed = /** @type {(inputs: Activity_Device_State_ChangedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} ändrade tillstånd`)
};

export const activity_empty = /** @type {(inputs: Activity_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen aktivitet`)
};

export const activity_event_automation_fired = /** @type {(inputs: Activity_Event_Automation_FiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisering körd`)
};

export const activity_event_availability = /** @type {(inputs: Activity_Event_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillgänglighet`)
};

export const activity_event_command_confirmed = /** @type {(inputs: Activity_Event_Command_ConfirmedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommando bekräftat`)
};

export const activity_event_command_failed = /** @type {(inputs: Activity_Event_Command_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommando misslyckades`)
};

export const activity_event_command_sent = /** @type {(inputs: Activity_Event_Command_SentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommando skickat`)
};

export const activity_event_device_action = /** @type {(inputs: Activity_Event_Device_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetsåtgärd`)
};

export const activity_event_device_added = /** @type {(inputs: Activity_Event_Device_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet har lagts till`)
};

export const activity_event_device_removed = /** @type {(inputs: Activity_Event_Device_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten har tagits bort`)
};

export const activity_event_node_activated = /** @type {(inputs: Activity_Event_Node_ActivatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noden aktiverad`)
};

export const activity_event_scene_applied = /** @type {(inputs: Activity_Event_Scene_AppliedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen aktiverad`)
};

export const activity_event_state_changed = /** @type {(inputs: Activity_Event_State_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd ändrat`)
};

export const activity_event_webhook_received = /** @type {(inputs: Activity_Event_Webhook_ReceivedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook mottogs`)
};

export const activity_filter_capability = /** @type {(inputs: Activity_Filter_CapabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funktion`)
};

export const activity_filter_device = /** @type {(inputs: Activity_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const activity_filter_room = /** @type {(inputs: Activity_Filter_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const activity_filter_type = /** @type {(inputs: Activity_Filter_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Händelsetyp`)
};

export const activity_generic_automation = /** @type {(inputs: Activity_Generic_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisering`)
};

export const activity_generic_device = /** @type {(inputs: Activity_Generic_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const activity_message = /** @type {(inputs: Activity_MessageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meddelande`)
};

export const activity_no_match = /** @type {(inputs: Activity_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen aktivitet matchar dina filter.`)
};

export const activity_node_activated = /** @type {(inputs: Activity_Node_ActivatedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: nod aktiverad`)
};

export const activity_node_deactivated = /** @type {(inputs: Activity_Node_DeactivatedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: noden avaktiverad`)
};

export const activity_node_pending = /** @type {(inputs: Activity_Node_PendingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: väntar på att villkoret ska hålla i sig`)
};

export const activity_payload = /** @type {(inputs: Activity_PayloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Data`)
};

export const activity_query_add = /** @type {(inputs: Activity_Query_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till villkor`)
};

export const activity_query_agent = /** @type {(inputs: Activity_Query_AgentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive AI`)
};

export const activity_query_any = /** @type {(inputs: Activity_Query_AnyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Valfritt värde`)
};

export const activity_query_ask = /** @type {(inputs: Activity_Query_AskInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fråga Hive`)
};

export const activity_query_ask_error = /** @type {(inputs: Activity_Query_Ask_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte skapa en sökning. Prova en annan fråga.`)
};

export const activity_query_carried = /** @type {(inputs: Activity_Query_CarriedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redan aktiv vid periodens början`)
};

export const activity_query_changed_to = /** @type {(inputs: Activity_Query_Changed_ToInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändrades till`)
};

export const activity_query_chat = /** @type {(inputs: Activity_Query_ChatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chatta om detta`)
};

export const activity_query_choose = /** @type {(inputs: Activity_Query_ChooseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj källa`)
};

export const activity_query_comparison = /** @type {(inputs: Activity_Query_ComparisonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jämförelse`)
};

export const activity_query_device_search = /** @type {(inputs: Activity_Query_Device_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök enhetsnamn…`)
};

export const activity_query_ended = /** @type {(inputs: Activity_Query_EndedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt avslutades`)
};

export const activity_query_events = /** @type {(inputs: Activity_Query_EventsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`1 matchande händelse`);
	return /** @type {LocalizedString} */ (`${i?.count} matchande händelser`)
	
};

export const activity_query_field = /** @type {(inputs: Activity_Query_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd eller mätvärde`)
};

export const activity_query_filters_clear = /** @type {(inputs: Activity_Query_Filters_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa filter`)
};

export const activity_query_gte = /** @type {(inputs: Activity_Query_GteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Minst`)
};

export const activity_query_higher = /** @type {(inputs: Activity_Query_HigherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Över`)
};

export const activity_query_is = /** @type {(inputs: Activity_Query_IsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Är`)
};

export const activity_query_is_not = /** @type {(inputs: Activity_Query_Is_NotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Är inte`)
};

export const activity_query_last_change = /** @type {(inputs: Activity_Query_Last_ChangeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} ändrades senast till ${i?.value} den ${i?.time}.`)
};

export const activity_query_last_off = /** @type {(inputs: Activity_Query_Last_OffInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} stängdes senast av ${i?.time}.`)
};

export const activity_query_last_on = /** @type {(inputs: Activity_Query_Last_OnInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} slogs senast på ${i?.time}.`)
};

export const activity_query_lower = /** @type {(inputs: Activity_Query_LowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Under`)
};

export const activity_query_lte = /** @type {(inputs: Activity_Query_LteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högst`)
};

export const activity_query_none = /** @type {(inputs: Activity_Query_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga träffar registrerades under perioden.`)
};

export const activity_query_none_partial = /** @type {(inputs: Activity_Query_None_PartialInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga träffar i den tillgängliga historiken.`)
};

export const activity_query_ongoing = /** @type {(inputs: Activity_Query_OngoingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiv vid periodens slut`)
};

export const activity_query_open = /** @type {(inputs: Activity_Query_OpenInputs) => LocalizedString} */ (i) => {const transitionsPlural = registry.plural("sv", i?.transitions, {});
	if (transitionsPlural === "one") return /** @type {LocalizedString} */ (`Öppen i ${i?.duration} med 1 bekräftad öppning.`);
	return /** @type {LocalizedString} */ (`Öppen i ${i?.duration} med ${i?.transitions} bekräftade öppningar.`)
	
};

export const activity_query_periods = /** @type {(inputs: Activity_Query_PeriodsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.duration} under 1 matchande period.`);
	return /** @type {LocalizedString} */ (`${i?.duration} under ${i?.count} matchande perioder.`)
	
};

export const activity_query_readings = /** @type {(inputs: Activity_Query_ReadingsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`1 mätvärde`);
	return /** @type {LocalizedString} */ (`${i?.count} mätvärden`)
	
};

export const activity_query_started = /** @type {(inputs: Activity_Query_StartedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt startade`)
};

export const activity_query_today = /** @type {(inputs: Activity_Query_TodayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Idag`)
};

export const activity_query_week = /** @type {(inputs: Activity_Query_WeekInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förra veckan`)
};

export const activity_query_yesterday = /** @type {(inputs: Activity_Query_YesterdayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Igår`)
};

export const activity_scene_applied = /** @type {(inputs: Activity_Scene_AppliedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Scen aktiverad: ${i?.name}`)
};

export const activity_scene_applied_generic = /** @type {(inputs: Activity_Scene_Applied_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen aktiverad`)
};

export const activity_search = /** @type {(inputs: Activity_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland händelser…`)
};

export const activity_since_days = /** @type {(inputs: Activity_Since_DaysInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Sista ${i?.count} dagar`)
};

export const activity_since_hour = /** @type {(inputs: Activity_Since_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sista timmen`)
};

export const activity_since_hours = /** @type {(inputs: Activity_Since_HoursInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Sista ${i?.count} timmar`)
};

export const activity_since_minutes = /** @type {(inputs: Activity_Since_MinutesInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Sista ${i?.count} minuter`)
};

export const activity_time = /** @type {(inputs: Activity_TimeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tid`)
};

export const activity_type_action = /** @type {(inputs: Activity_Type_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Handling`)
};

export const activity_type_added = /** @type {(inputs: Activity_Type_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillagd`)
};

export const activity_type_automation = /** @type {(inputs: Activity_Type_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisering`)
};

export const activity_type_availability = /** @type {(inputs: Activity_Type_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillgänglighet`)
};

export const activity_type_command = /** @type {(inputs: Activity_Type_CommandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommando`)
};

export const activity_type_node = /** @type {(inputs: Activity_Type_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nod`)
};

export const activity_type_removed = /** @type {(inputs: Activity_Type_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Borttagen`)
};

export const activity_type_scene = /** @type {(inputs: Activity_Type_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen`)
};

export const activity_type_state = /** @type {(inputs: Activity_Type_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd`)
};

export const activity_type_webhook = /** @type {(inputs: Activity_Type_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook`)
};

export const activity_unknown = /** @type {(inputs: Activity_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivitetshändelse`)
};

export const activity_webhook_received = /** @type {(inputs: Activity_Webhook_ReceivedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Webhook mottog: ${i?.name}`)
};

export const activity_webhook_received_generic = /** @type {(inputs: Activity_Webhook_Received_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook mottogs`)
};

export const alarm_battery_low = /** @type {(inputs: Alarm_Battery_LowInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Enhet "${i?.name}" batteriet är ${i?.value}%`)
};

export const alarm_broker_disconnected = /** @type {(inputs: Alarm_Broker_DisconnectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zigbee2MQTT-brokern är frånkopplad`)
};

export const alarm_cleaning_due = /** @type {(inputs: Alarm_Cleaning_DueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: ${i?.task}.`)
};

export const alarm_cleaning_soon = /** @type {(inputs: Alarm_Cleaning_SoonInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: ${i?.task} snart.`)
};

export const alarm_device_unavailable = /** @type {(inputs: Alarm_Device_UnavailableInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Enheten ”${i?.name}” har inte rapporterat på ett tag`)
};

export const alarm_disk_low = /** @type {(inputs: Alarm_Disk_LowInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Diskfritt utrymme är ${i?.value}%, under ${i?.threshold}% tröskel`)
};

export const alarm_memory_high = /** @type {(inputs: Alarm_Memory_HighInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Go heap tilldelning är ${i?.value} MiB, ovanför ${i?.threshold} MiB tröskel`)
};

export const alarm_multiple_raised = /** @type {(inputs: Alarm_Multiple_RaisedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flera larm har precis utlösts.`)
};

export const alarm_new_count = /** @type {(inputs: Alarm_New_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} nytt larm`);
	return /** @type {LocalizedString} */ (`${i?.count} nya larm`)
	
};

export const alarm_toast_description = /** @type {(inputs: Alarm_Toast_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Larm: ${i?.id}`)
};

export const alarm_unknown_system = /** @type {(inputs: Alarm_Unknown_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Systemlarm`)
};

export const alarms_column_count = /** @type {(inputs: Alarms_Column_CountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Antal`)
};

export const alarms_column_last_raised = /** @type {(inputs: Alarms_Column_Last_RaisedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senast utlöst`)
};

export const alarms_column_message = /** @type {(inputs: Alarms_Column_MessageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meddelande`)
};

export const alarms_delete_aria = /** @type {(inputs: Alarms_Delete_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort larm`)
};

export const alarms_delete_auto_description = /** @type {(inputs: Alarms_Delete_Auto_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta larm försvinner normalt när det underliggande tillståndet löser sig. Att radera det manuellt kan dölja ett pågående problem.`)
};

export const alarms_delete_description = /** @type {(inputs: Alarms_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Är du säker på att du vill ta bort det här alarmet?`)
};

export const alarms_delete_many_description = /** @type {(inputs: Alarms_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta rensar de valda larmen permanent. Autolarm som fortfarande aktiveras kommer att dyka upp igen.`)
};

export const alarms_delete_many_title = /** @type {(inputs: Alarms_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} larm?`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} larm?`)
	
};

export const alarms_delete_title = /** @type {(inputs: Alarms_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort larm`)
};

export const alarms_empty = /** @type {(inputs: Alarms_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga aktiva larm`)
};

export const alarms_filter_kind = /** @type {(inputs: Alarms_Filter_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const alarms_filter_severity = /** @type {(inputs: Alarms_Filter_SeverityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Allvarlighetsgrad`)
};

export const alarms_filter_since = /** @type {(inputs: Alarms_Filter_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sedan`)
};

export const alarms_filter_source = /** @type {(inputs: Alarms_Filter_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källa`)
};

export const alarms_kind_auto = /** @type {(inputs: Alarms_Kind_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auto`)
};

export const alarms_kind_one_shot = /** @type {(inputs: Alarms_Kind_One_ShotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`One-shot`)
};

export const alarms_no_match = /** @type {(inputs: Alarms_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga larm matchar dina filter.`)
};

export const alarms_search = /** @type {(inputs: Alarms_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland larm…`)
};

export const alarms_select = /** @type {(inputs: Alarms_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välj alarm ${i?.id}`)
};

export const alarms_severity_aria = /** @type {(inputs: Alarms_Severity_AriaInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.severity} allvarlighetsgrad`)
};

export const alarms_severity_high = /** @type {(inputs: Alarms_Severity_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hög`)
};

export const alarms_severity_low = /** @type {(inputs: Alarms_Severity_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låg`)
};

export const alarms_severity_medium = /** @type {(inputs: Alarms_Severity_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medel`)
};

export const alarms_title = /** @type {(inputs: Alarms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Larm`)
};

export const assistant_acknowledge = /** @type {(inputs: Assistant_AcknowledgeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jag förstår konsekvenserna och vill fortsätta.`)
};

export const assistant_attach = /** @type {(inputs: Assistant_AttachInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bifoga bilder`)
};

export const assistant_classifying = /** @type {(inputs: Assistant_ClassifyingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tänker…`)
};

export const assistant_completed = /** @type {(inputs: Assistant_CompletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slutfört`)
};

export const assistant_configure = /** @type {(inputs: Assistant_ConfigureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Konfigurera Claude`)
};

export const assistant_continue = /** @type {(inputs: Assistant_ContinueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fortsätt`)
};

export const assistant_controls = /** @type {(inputs: Assistant_ControlsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chattkontroller`)
};

export const assistant_delete = /** @type {(inputs: Assistant_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort chatt`)
};

export const assistant_delete_description = /** @type {(inputs: Assistant_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta tar bort chatten och dess bilder. Redan utförda ändringar i ditt hem behålls.`)
};

export const assistant_description = /** @type {(inputs: Assistant_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chatta med Claude för att styra ditt hem.`)
};

export const assistant_disabled = /** @type {(inputs: Assistant_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera Claude under Integrationer för att starta en chatt.`)
};

export const assistant_empty = /** @type {(inputs: Assistant_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vad vill du att ditt hem ska göra?`)
};

export const assistant_error = /** @type {(inputs: Assistant_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte slutföra förfrågan. Försök igen.`)
};

export const assistant_executing = /** @type {(inputs: Assistant_ExecutingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillämpar ändringar`)
};

export const assistant_failed = /** @type {(inputs: Assistant_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Misslyckades`)
};

export const assistant_hint = /** @type {(inputs: Assistant_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa en automation, skapa en scen från ett foto eller kontrollera dina lampor.`)
};

export const assistant_history = /** @type {(inputs: Assistant_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dina chattar`)
};

export const assistant_image_limit = /** @type {(inputs: Assistant_Image_LimitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Upp till 4 bilder per meddelande (JPEG, PNG eller WebP)`)
};

export const assistant_image_size = /** @type {(inputs: Assistant_Image_SizeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj bilder på högst 25 MB.`)
};

export const assistant_interrupted = /** @type {(inputs: Assistant_InterruptedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avbruten. Slutförda åtgärder sparas; skicka ett meddelande för att fortsätta.`)
};

export const assistant_name_hint = /** @type {(inputs: Assistant_Name_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lämna tomt för att använda det automatiska namnet.`)
};

export const assistant_new = /** @type {(inputs: Assistant_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ny chatt`)
};

export const assistant_placeholder = /** @type {(inputs: Assistant_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fråga Hive…`)
};

export const assistant_private_input = /** @type {(inputs: Assistant_Private_InputInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dessa värden skickas direkt till Hive och döljs för Claude.`)
};

export const assistant_queued = /** @type {(inputs: Assistant_QueuedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I kö`)
};

export const assistant_reading = /** @type {(inputs: Assistant_ReadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kollar…`)
};

export const assistant_reject = /** @type {(inputs: Assistant_RejectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avböj`)
};

export const assistant_rejected = /** @type {(inputs: Assistant_RejectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avböjd`)
};

export const assistant_remove_image = /** @type {(inputs: Assistant_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort bild`)
};

export const assistant_rename = /** @type {(inputs: Assistant_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt namn på chatt`)
};

export const assistant_reply_failed = /** @type {(inputs: Assistant_Reply_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att få ett svar.`)
};

export const assistant_retrying = /** @type {(inputs: Assistant_RetryingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Väntar på Claude`)
};

export const assistant_reveal = /** @type {(inputs: Assistant_RevealInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa privat resultat (tillgängligt i 10 minuter)`)
};

export const assistant_send = /** @type {(inputs: Assistant_SendInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skicka meddelande`)
};

export const assistant_send_failed = /** @type {(inputs: Assistant_Send_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skicka meddelandet. Försök igen.`)
};

export const assistant_stale = /** @type {(inputs: Assistant_StaleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De berörda objekten har ändrats. Bekräftelsen har gått ut.`)
};

export const assistant_stop = /** @type {(inputs: Assistant_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stoppa`)
};

export const assistant_stopped = /** @type {(inputs: Assistant_StoppedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stoppad`)
};

export const assistant_thinking = /** @type {(inputs: Assistant_ThinkingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kollar…`)
};

export const assistant_title = /** @type {(inputs: Assistant_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Assistent`)
};

export const assistant_upload_image = /** @type {(inputs: Assistant_Upload_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ladda upp bild`)
};

export const assistant_waiting = /** @type {(inputs: Assistant_WaitingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Väntar på ditt beslut`)
};

export const assistant_writing = /** @type {(inputs: Assistant_WritingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skriver…`)
};

export const audit_action = /** @type {(inputs: Audit_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtgärd`)
};

export const audit_action_noun_alarm = /** @type {(inputs: Audit_Action_Noun_AlarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`larmet`)
};

export const audit_action_noun_alarms = /** @type {(inputs: Audit_Action_Noun_AlarmsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`larmen`)
};

export const audit_action_noun_automation = /** @type {(inputs: Audit_Action_Noun_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`automatiseringen`)
};

export const audit_action_noun_automation_edge = /** @type {(inputs: Audit_Action_Noun_Automation_EdgeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`automatiseringskopplingen`)
};

export const audit_action_noun_automation_node = /** @type {(inputs: Audit_Action_Noun_Automation_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`automatiseringsnoden`)
};

export const audit_action_noun_automations = /** @type {(inputs: Audit_Action_Noun_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`automatiseringarna`)
};

export const audit_action_noun_avatar = /** @type {(inputs: Audit_Action_Noun_AvatarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`profilbilden`)
};

export const audit_action_noun_claude_connection = /** @type {(inputs: Audit_Action_Noun_Claude_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Claude-anslutningen`)
};

export const audit_action_noun_claude_models = /** @type {(inputs: Audit_Action_Noun_Claude_ModelsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Claude-modellerna`)
};

export const audit_action_noun_claude_settings = /** @type {(inputs: Audit_Action_Noun_Claude_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Claude-inställningarna`)
};

export const audit_action_noun_cleaning = /** @type {(inputs: Audit_Action_Noun_CleaningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`städningen`)
};

export const audit_action_noun_cleaning_plan = /** @type {(inputs: Audit_Action_Noun_Cleaning_PlanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`städplanen`)
};

export const audit_action_noun_device = /** @type {(inputs: Audit_Action_Noun_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enheten`)
};

export const audit_action_noun_device_action = /** @type {(inputs: Audit_Action_Noun_Device_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enhetshändelsen`)
};

export const audit_action_noun_device_command = /** @type {(inputs: Audit_Action_Noun_Device_CommandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enhetskommandot`)
};

export const audit_action_noun_device_settings = /** @type {(inputs: Audit_Action_Noun_Device_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enhetsinställningarna`)
};

export const audit_action_noun_device_state = /** @type {(inputs: Audit_Action_Noun_Device_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enhetstillståndet`)
};

export const audit_action_noun_devices = /** @type {(inputs: Audit_Action_Noun_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enheterna`)
};

export const audit_action_noun_dreame_connection = /** @type {(inputs: Audit_Action_Noun_Dreame_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dreame-anslutningen`)
};

export const audit_action_noun_dreame_diagnostics = /** @type {(inputs: Audit_Action_Noun_Dreame_DiagnosticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dreame-diagnostiken`)
};

export const audit_action_noun_dreame_settings = /** @type {(inputs: Audit_Action_Noun_Dreame_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dreame-inställningarna`)
};

export const audit_action_noun_effect = /** @type {(inputs: Audit_Action_Noun_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`effekten`)
};

export const audit_action_noun_effect_clip = /** @type {(inputs: Audit_Action_Noun_Effect_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`effektklippet`)
};

export const audit_action_noun_effect_track = /** @type {(inputs: Audit_Action_Noun_Effect_TrackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`effektspåret`)
};

export const audit_action_noun_effects = /** @type {(inputs: Audit_Action_Noun_EffectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`effekterna`)
};

export const audit_action_noun_floorplan = /** @type {(inputs: Audit_Action_Noun_FloorplanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`planritningen`)
};

export const audit_action_noun_floorplan_door_binding = /** @type {(inputs: Audit_Action_Noun_Floorplan_Door_BindingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`dörrkopplingen`)
};

export const audit_action_noun_floorplan_furniture = /** @type {(inputs: Audit_Action_Noun_Floorplan_FurnitureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`möbelplaceringen`)
};

export const audit_action_noun_floorplan_opening = /** @type {(inputs: Audit_Action_Noun_Floorplan_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`öppningen i planritningen`)
};

export const audit_action_noun_floorplan_placement = /** @type {(inputs: Audit_Action_Noun_Floorplan_PlacementInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enhetsplaceringen`)
};

export const audit_action_noun_floorplan_room = /** @type {(inputs: Audit_Action_Noun_Floorplan_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`rummet i planritningen`)
};

export const audit_action_noun_floorplan_vertex = /** @type {(inputs: Audit_Action_Noun_Floorplan_VertexInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`hörnet i planritningen`)
};

export const audit_action_noun_floorplan_wall = /** @type {(inputs: Audit_Action_Noun_Floorplan_WallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`väggen i planritningen`)
};

export const audit_action_noun_floorplans = /** @type {(inputs: Audit_Action_Noun_FloorplansInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`planritningarna`)
};

export const audit_action_noun_group = /** @type {(inputs: Audit_Action_Noun_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gruppen`)
};

export const audit_action_noun_group_member = /** @type {(inputs: Audit_Action_Noun_Group_MemberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gruppmedlemmen`)
};

export const audit_action_noun_group_members = /** @type {(inputs: Audit_Action_Noun_Group_MembersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gruppmedlemmarna`)
};

export const audit_action_noun_group_tag = /** @type {(inputs: Audit_Action_Noun_Group_TagInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gruppetiketten`)
};

export const audit_action_noun_groups = /** @type {(inputs: Audit_Action_Noun_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`grupperna`)
};

export const audit_action_noun_guest = /** @type {(inputs: Audit_Action_Noun_GuestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gästen`)
};

export const audit_action_noun_guest_access = /** @type {(inputs: Audit_Action_Noun_Guest_AccessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gäståtkomsten`)
};

export const audit_action_noun_guest_language = /** @type {(inputs: Audit_Action_Noun_Guest_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gästspråket`)
};

export const audit_action_noun_guest_sign_in = /** @type {(inputs: Audit_Action_Noun_Guest_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gästinloggningen`)
};

export const audit_action_noun_guests = /** @type {(inputs: Audit_Action_Noun_GuestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`gästerna`)
};

export const audit_action_noun_integration = /** @type {(inputs: Audit_Action_Noun_IntegrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`integrationen`)
};

export const audit_action_noun_integrations = /** @type {(inputs: Audit_Action_Noun_IntegrationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`integrationerna`)
};

export const audit_action_noun_lifx_devices = /** @type {(inputs: Audit_Action_Noun_Lifx_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`LIFX-lamporna`)
};

export const audit_action_noun_lifx_settings = /** @type {(inputs: Audit_Action_Noun_Lifx_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`LIFX-inställningarna`)
};

export const audit_action_noun_lighting = /** @type {(inputs: Audit_Action_Noun_LightingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`belysningen`)
};

export const audit_action_noun_maintenance_task = /** @type {(inputs: Audit_Action_Noun_Maintenance_TaskInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`underhållsuppgiften`)
};

export const audit_action_noun_maintenance_tasks = /** @type {(inputs: Audit_Action_Noun_Maintenance_TasksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`underhållsuppgifterna`)
};

export const audit_action_noun_network_scan = /** @type {(inputs: Audit_Action_Noun_Network_ScanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`nätverksskanningen`)
};

export const audit_action_noun_operation = /** @type {(inputs: Audit_Action_Noun_OperationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`åtgärden`)
};

export const audit_action_noun_passkey = /** @type {(inputs: Audit_Action_Noun_PasskeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`nyckeln`)
};

export const audit_action_noun_passkey_sign_in = /** @type {(inputs: Audit_Action_Noun_Passkey_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inloggningen med nyckel`)
};

export const audit_action_noun_passkey_verification = /** @type {(inputs: Audit_Action_Noun_Passkey_VerificationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`verifieringen med nyckel`)
};

export const audit_action_noun_password = /** @type {(inputs: Audit_Action_Noun_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`lösenordet`)
};

export const audit_action_noun_profile = /** @type {(inputs: Audit_Action_Noun_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`profilen`)
};

export const audit_action_noun_room = /** @type {(inputs: Audit_Action_Noun_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`rummet`)
};

export const audit_action_noun_room_member = /** @type {(inputs: Audit_Action_Noun_Room_MemberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`rumsmedlemmen`)
};

export const audit_action_noun_room_members = /** @type {(inputs: Audit_Action_Noun_Room_MembersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`rumsmedlemmarna`)
};

export const audit_action_noun_rooms = /** @type {(inputs: Audit_Action_Noun_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`rummen`)
};

export const audit_action_noun_scene = /** @type {(inputs: Audit_Action_Noun_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`scenen`)
};

export const audit_action_noun_scene_lighting = /** @type {(inputs: Audit_Action_Noun_Scene_LightingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`scenbelysningen`)
};

export const audit_action_noun_scene_override = /** @type {(inputs: Audit_Action_Noun_Scene_OverrideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`scenundantaget`)
};

export const audit_action_noun_scene_target = /** @type {(inputs: Audit_Action_Noun_Scene_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`scenmålet`)
};

export const audit_action_noun_scenes = /** @type {(inputs: Audit_Action_Noun_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`scenerna`)
};

export const audit_action_noun_seen_devices = /** @type {(inputs: Audit_Action_Noun_Seen_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`enheterna som sedda`)
};

export const audit_action_noun_sessions = /** @type {(inputs: Audit_Action_Noun_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`sessionerna`)
};

export const audit_action_noun_setting = /** @type {(inputs: Audit_Action_Noun_SettingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inställningen`)
};

export const audit_action_noun_settings = /** @type {(inputs: Audit_Action_Noun_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inställningarna`)
};

export const audit_action_noun_sign_in = /** @type {(inputs: Audit_Action_Noun_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inloggningen`)
};

export const audit_action_noun_translation = /** @type {(inputs: Audit_Action_Noun_TranslationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`översättningen`)
};

export const audit_action_noun_translations = /** @type {(inputs: Audit_Action_Noun_TranslationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`översättningarna`)
};

export const audit_action_noun_tuya_connection = /** @type {(inputs: Audit_Action_Noun_Tuya_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tuya-anslutningen`)
};

export const audit_action_noun_tuya_devices = /** @type {(inputs: Audit_Action_Noun_Tuya_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tuya-enheterna`)
};

export const audit_action_noun_tuya_settings = /** @type {(inputs: Audit_Action_Noun_Tuya_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tuya-inställningarna`)
};

export const audit_action_noun_user = /** @type {(inputs: Audit_Action_Noun_UserInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`användaren`)
};

export const audit_action_noun_users = /** @type {(inputs: Audit_Action_Noun_UsersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`användarna`)
};

export const audit_action_noun_vacuum_alignment = /** @type {(inputs: Audit_Action_Noun_Vacuum_AlignmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`dammsugarkartans inpassning`)
};

export const audit_action_noun_vacuum_command = /** @type {(inputs: Audit_Action_Noun_Vacuum_CommandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`dammsugarkommandot`)
};

export const audit_action_noun_vacuum_links = /** @type {(inputs: Audit_Action_Noun_Vacuum_LinksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`dammsugarens rumskopplingar`)
};

export const audit_action_noun_webhook = /** @type {(inputs: Audit_Action_Noun_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`webhook-adressen`)
};

export const audit_action_noun_webhook_secret = /** @type {(inputs: Audit_Action_Noun_Webhook_SecretInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`webhook-nyckeln`)
};

export const audit_action_noun_webhooks = /** @type {(inputs: Audit_Action_Noun_WebhooksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`webhook-adresserna`)
};

export const audit_action_noun_zigbee_connection = /** @type {(inputs: Audit_Action_Noun_Zigbee_ConnectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zigbee2MQTT-anslutningen`)
};

export const audit_action_noun_zigbee_settings = /** @type {(inputs: Audit_Action_Noun_Zigbee_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zigbee2MQTT-inställningarna`)
};

export const audit_action_phrase = /** @type {(inputs: Audit_Action_PhraseInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.verb} ${i?.noun}`)
};

export const audit_action_verb_added = /** @type {(inputs: Audit_Action_Verb_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lade till`)
};

export const audit_action_verb_applied = /** @type {(inputs: Audit_Action_Verb_AppliedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillämpade`)
};

export const audit_action_verb_attempted = /** @type {(inputs: Audit_Action_Verb_AttemptedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Försökte utföra`)
};

export const audit_action_verb_changed = /** @type {(inputs: Audit_Action_Verb_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändrade`)
};

export const audit_action_verb_completed = /** @type {(inputs: Audit_Action_Verb_CompletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slutförde`)
};

export const audit_action_verb_confirmed = /** @type {(inputs: Audit_Action_Verb_ConfirmedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräftade`)
};

export const audit_action_verb_created = /** @type {(inputs: Audit_Action_Verb_CreatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapade`)
};

export const audit_action_verb_deactivated = /** @type {(inputs: Audit_Action_Verb_DeactivatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avaktiverade`)
};

export const audit_action_verb_deleted = /** @type {(inputs: Audit_Action_Verb_DeletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Raderade`)
};

export const audit_action_verb_disabled = /** @type {(inputs: Audit_Action_Verb_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverade`)
};

export const audit_action_verb_discovered = /** @type {(inputs: Audit_Action_Verb_DiscoveredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hämtade`)
};

export const audit_action_verb_enabled = /** @type {(inputs: Audit_Action_Verb_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverade`)
};

export const audit_action_verb_ended = /** @type {(inputs: Audit_Action_Verb_EndedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avslutade`)
};

export const audit_action_verb_extended = /** @type {(inputs: Audit_Action_Verb_ExtendedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förlängde`)
};

export const audit_action_verb_marked = /** @type {(inputs: Audit_Action_Verb_MarkedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markerade`)
};

export const audit_action_verb_prepared = /** @type {(inputs: Audit_Action_Verb_PreparedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förberedde`)
};

export const audit_action_verb_raised = /** @type {(inputs: Audit_Action_Verb_RaisedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utlöste`)
};

export const audit_action_verb_ran = /** @type {(inputs: Audit_Action_Verb_RanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körde`)
};

export const audit_action_verb_removed = /** @type {(inputs: Audit_Action_Verb_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tog bort`)
};

export const audit_action_verb_requested = /** @type {(inputs: Audit_Action_Verb_RequestedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Begärde`)
};

export const audit_action_verb_reset = /** @type {(inputs: Audit_Action_Verb_ResetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Återställde`)
};

export const audit_action_verb_restored = /** @type {(inputs: Audit_Action_Verb_RestoredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Återställde`)
};

export const audit_action_verb_rotated = /** @type {(inputs: Audit_Action_Verb_RotatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bytte`)
};

export const audit_action_verb_sent = /** @type {(inputs: Audit_Action_Verb_SentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skickade`)
};

export const audit_action_verb_set = /** @type {(inputs: Audit_Action_Verb_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställde in`)
};

export const audit_action_verb_simulated = /** @type {(inputs: Audit_Action_Verb_SimulatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Simulerade`)
};

export const audit_action_verb_started = /** @type {(inputs: Audit_Action_Verb_StartedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Startade`)
};

export const audit_action_verb_stopped = /** @type {(inputs: Audit_Action_Verb_StoppedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stoppade`)
};

export const audit_action_verb_summarized = /** @type {(inputs: Audit_Action_Verb_SummarizedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sammanfattade`)
};

export const audit_action_verb_superseded = /** @type {(inputs: Audit_Action_Verb_SupersededInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ersatte`)
};

export const audit_action_verb_synced = /** @type {(inputs: Audit_Action_Verb_SyncedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Synkroniserade`)
};

export const audit_action_verb_tested = /** @type {(inputs: Audit_Action_Verb_TestedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Testade`)
};

export const audit_action_verb_toggled = /** @type {(inputs: Audit_Action_Verb_ToggledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Växlade`)
};

export const audit_action_verb_triggered = /** @type {(inputs: Audit_Action_Verb_TriggeredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utlöste`)
};

export const audit_action_verb_updated = /** @type {(inputs: Audit_Action_Verb_UpdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppdaterade`)
};

export const audit_actor = /** @type {(inputs: Audit_ActorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktör`)
};

export const audit_actual = /** @type {(inputs: Audit_ActualInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändringar`)
};

export const audit_after = /** @type {(inputs: Audit_AfterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Efter`)
};

export const audit_before = /** @type {(inputs: Audit_BeforeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Före`)
};

export const audit_conversation = /** @type {(inputs: Audit_ConversationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öppna konversation`)
};

export const audit_empty = /** @type {(inputs: Audit_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga loggposter matchar sökningen.`)
};

export const audit_entity = /** @type {(inputs: Audit_EntityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Objekt`)
};

export const audit_json = /** @type {(inputs: Audit_JsonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`JSON-diff`)
};

export const audit_json_details = /** @type {(inputs: Audit_Json_DetailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`JSON-detaljer`)
};

export const audit_new = /** @type {(inputs: Audit_NewInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} nya ändringar`)
};

export const audit_no_change = /** @type {(inputs: Audit_No_ChangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga ändringar registrerade.`)
};

export const audit_operation = /** @type {(inputs: Audit_OperationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtgärd`)
};

export const audit_parent = /** @type {(inputs: Audit_ParentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öppna startande åtgärd`)
};

export const audit_property = /** @type {(inputs: Audit_PropertyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Egenskap`)
};

export const audit_proposed = /** @type {(inputs: Audit_ProposedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Föreslagna ändringar`)
};

export const audit_result = /** @type {(inputs: Audit_ResultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Resultat`)
};

export const audit_since = /** @type {(inputs: Audit_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sedan`)
};

export const audit_source = /** @type {(inputs: Audit_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källa`)
};

export const audit_time = /** @type {(inputs: Audit_TimeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tid`)
};

export const audit_type = /** @type {(inputs: Audit_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const auth_bootstrap_help = /** @type {(inputs: Auth_Bootstrap_HelpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Läs token från ${i?.path} på servern.`)
};

export const auth_bootstrap_token = /** @type {(inputs: Auth_Bootstrap_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bootstrap-token`)
};

export const auth_choose_password = /** @type {(inputs: Auth_Choose_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett lösenord innan du fortsätter.`)
};

export const auth_confirm_new_password = /** @type {(inputs: Auth_Confirm_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräfta nytt lösenord`)
};

export const auth_confirm_password = /** @type {(inputs: Auth_Confirm_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräfta lösenord`)
};

export const auth_create_user = /** @type {(inputs: Auth_Create_UserInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa användare`)
};

export const auth_create_user_failed = /** @type {(inputs: Auth_Create_User_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa användare.`)
};

export const auth_login_failed = /** @type {(inputs: Auth_Login_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inloggningen misslyckades. Kontrollera ditt användarnamn och lösenord.`)
};

export const auth_name = /** @type {(inputs: Auth_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const auth_new_password = /** @type {(inputs: Auth_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nytt lösenord`)
};

export const auth_password = /** @type {(inputs: Auth_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenord`)
};

export const auth_password_complexity = /** @type {(inputs: Auth_Password_ComplexityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta med en stor bokstav, en liten bokstav och en siffra.`)
};

export const auth_password_hint = /** @type {(inputs: Auth_Password_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Använd minst ${i?.count} tecken, varav minst en stor bokstav, en liten bokstav och en siffra.`)
};

export const auth_password_minimum = /** @type {(inputs: Auth_Password_MinimumInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Lösenordet måste vara minst ${i?.count} tecken.`)
};

export const auth_password_set = /** @type {(inputs: Auth_Password_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenord inställt`)
};

export const auth_passwords_mismatch = /** @type {(inputs: Auth_Passwords_MismatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenorden matchar inte.`)
};

export const auth_set_a_new_password = /** @type {(inputs: Auth_Set_A_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett nytt lösenord`)
};

export const auth_set_new_password = /** @type {(inputs: Auth_Set_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange nytt lösenord`)
};

export const auth_set_password = /** @type {(inputs: Auth_Set_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange lösenord`)
};

export const auth_set_password_failed = /** @type {(inputs: Auth_Set_Password_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ange lösenord.`)
};

export const auth_setup = /** @type {(inputs: Auth_SetupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inställning`)
};

export const auth_setup_description = /** @type {(inputs: Auth_Setup_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa den första användaren. Detta kommer att vara ditt administratörskonto.`)
};

export const auth_setup_welcome = /** @type {(inputs: Auth_Setup_WelcomeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välkommen till Hive!`)
};

export const auth_sign_in = /** @type {(inputs: Auth_Sign_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in`)
};

export const auth_sign_in_title = /** @type {(inputs: Auth_Sign_In_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in`)
};

export const auth_username = /** @type {(inputs: Auth_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användarnamn`)
};

export const auth_welcome_choose_password = /** @type {(inputs: Auth_Welcome_Choose_PasswordInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välkomna, ${i?.name}. Välj ett lösenord innan du fortsätter.`)
};

export const auto_add_devices = /** @type {(inputs: Auto_Add_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg automatiskt till nya enheter`)
};

export const automation_action_activate_scene = /** @type {(inputs: Automation_Action_Activate_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera scen`)
};

export const automation_action_activate_scene_description = /** @type {(inputs: Automation_Action_Activate_Scene_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverar en scen`)
};

export const automation_action_change_value = /** @type {(inputs: Automation_Action_Change_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra värde`)
};

export const automation_action_change_value_description = /** @type {(inputs: Automation_Action_Change_Value_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändrar ett numeriskt värde`)
};

export const automation_action_clear_alarm = /** @type {(inputs: Automation_Action_Clear_AlarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa larm`)
};

export const automation_action_clear_alarm_description = /** @type {(inputs: Automation_Action_Clear_Alarm_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensar ett matchande larm`)
};

export const automation_action_configure_device = /** @type {(inputs: Automation_Action_Configure_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Konfigurera enhet`)
};

export const automation_action_configure_device_description = /** @type {(inputs: Automation_Action_Configure_Device_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändrar beständiga enhetsinställningar`)
};

export const automation_action_cycle_scenes = /** @type {(inputs: Automation_Action_Cycle_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scencykel`)
};

export const automation_action_cycle_scenes_description = /** @type {(inputs: Automation_Action_Cycle_Scenes_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avancerar genom en beställd scenlista`)
};

export const automation_action_raise_alarm = /** @type {(inputs: Automation_Action_Raise_AlarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera larm`)
};

export const automation_action_raise_alarm_description = /** @type {(inputs: Automation_Action_Raise_Alarm_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapar eller uppdaterar ett larm`)
};

export const automation_action_run_effect = /** @type {(inputs: Automation_Action_Run_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kör effekt`)
};

export const automation_action_run_effect_description = /** @type {(inputs: Automation_Action_Run_Effect_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Startar en effekt på matchande enheter`)
};

export const automation_action_set_state = /** @type {(inputs: Automation_Action_Set_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in tillstånd`)
};

export const automation_action_set_state_description = /** @type {(inputs: Automation_Action_Set_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställer in ett eller flera enhetstillståndsvärden`)
};

export const automation_action_toggle_state = /** @type {(inputs: Automation_Action_Toggle_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra tillstånd`)
};

export const automation_action_toggle_state_description = /** @type {(inputs: Automation_Action_Toggle_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändrar strömtillståndet för en enhet, grupp eller rum`)
};

export const automation_add_trigger = /** @type {(inputs: Automation_Add_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till utlösare`)
};

export const automation_change_delta = /** @type {(inputs: Automation_Change_DeltaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Delta`)
};

export const automation_change_no_fields = /** @type {(inputs: Automation_Change_No_FieldsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Target har inga justerbara numeriska fält.`)
};

export const automation_change_range = /** @type {(inputs: Automation_Change_RangeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Räckvidd: ${i?.minimum} – ${i?.maximum}`)
};

export const automation_change_select_field = /** @type {(inputs: Automation_Change_Select_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj fält`)
};

export const automation_change_value = /** @type {(inputs: Automation_Change_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Värde`)
};

export const automation_code_ambiguous_name = /** @type {(inputs: Automation_Code_Ambiguous_NameInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Fler än en träff för ”${i?.name}”; använd id:t`)
};

export const automation_code_check_json = /** @type {(inputs: Automation_Code_Check_JsonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollera JSON-syntaxen på den markerade raden.`)
};

export const automation_code_duplicate_id = /** @type {(inputs: Automation_Code_Duplicate_IdInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Id:t ”${i?.id}” används två gånger`)
};

export const automation_code_expected_array = /** @type {(inputs: Automation_Code_Expected_ArrayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förväntade en lista`)
};

export const automation_code_expected_number = /** @type {(inputs: Automation_Code_Expected_NumberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förväntade ett tal`)
};

export const automation_code_expected_object = /** @type {(inputs: Automation_Code_Expected_ObjectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förväntade ett objekt`)
};

export const automation_code_expected_string = /** @type {(inputs: Automation_Code_Expected_StringInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förväntade text`)
};

export const automation_code_invalid_duration = /** @type {(inputs: Automation_Code_Invalid_DurationInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`”${i?.value}” är ingen varaktighet som 10s, 5m eller 1h`)
};

export const automation_code_invalid_name = /** @type {(inputs: Automation_Code_Invalid_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Definitionsnamn består av bokstäver, siffror och understreck`)
};

export const automation_code_invalid_time = /** @type {(inputs: Automation_Code_Invalid_TimeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`”${i?.value}” är ingen tid som 07:30`)
};

export const automation_code_invalid_value = /** @type {(inputs: Automation_Code_Invalid_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ogiltigt värde för ”${i?.key}”`)
};

export const automation_code_key_after = /** @type {(inputs: Automation_Code_Key_AfterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs efter`)
};

export const automation_code_key_all = /** @type {(inputs: Automation_Code_Key_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla enheter matchar`)
};

export const automation_code_key_any = /** @type {(inputs: Automation_Code_Key_AnyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Någon enhet matchar`)
};

export const automation_code_key_avg = /** @type {(inputs: Automation_Code_Key_AvgInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medelvärde`)
};

export const automation_code_key_between = /** @type {(inputs: Automation_Code_Key_BetweenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mellan`)
};

export const automation_code_key_count = /** @type {(inputs: Automation_Code_Key_CountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Antal matchande enheter`)
};

export const automation_code_key_days = /** @type {(inputs: Automation_Code_Key_DaysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dagar`)
};

export const automation_code_key_define = /** @type {(inputs: Automation_Code_Key_DefineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Definitioner`)
};

export const automation_code_key_effect = /** @type {(inputs: Automation_Code_Key_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt`)
};

export const automation_code_key_event_type = /** @type {(inputs: Automation_Code_Key_Event_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Händelsetyp`)
};

export const automation_code_key_field = /** @type {(inputs: Automation_Code_Key_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fält`)
};

export const automation_code_key_filters = /** @type {(inputs: Automation_Code_Key_FiltersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Filter`)
};

export const automation_code_key_graph = /** @type {(inputs: Automation_Code_Key_GraphInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Graf`)
};

export const automation_code_key_id = /** @type {(inputs: Automation_Code_Key_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Id`)
};

export const automation_code_key_max = /** @type {(inputs: Automation_Code_Key_MaxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högsta`)
};

export const automation_code_key_message = /** @type {(inputs: Automation_Code_Key_MessageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meddelande`)
};

export const automation_code_key_min = /** @type {(inputs: Automation_Code_Key_MinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägsta`)
};

export const automation_code_key_name = /** @type {(inputs: Automation_Code_Key_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const automation_code_key_not = /** @type {(inputs: Automation_Code_Key_NotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte`)
};

export const automation_code_key_rules = /** @type {(inputs: Automation_Code_Key_RulesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Regler`)
};

export const automation_code_key_scene_active = /** @type {(inputs: Automation_Code_Key_Scene_ActiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scenen är aktiv`)
};

export const automation_code_key_settings = /** @type {(inputs: Automation_Code_Key_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inställningar`)
};

export const automation_code_key_since = /** @type {(inputs: Automation_Code_Key_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oförändrad i`)
};

export const automation_code_key_state = /** @type {(inputs: Automation_Code_Key_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd`)
};

export const automation_code_key_target = /** @type {(inputs: Automation_Code_Key_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Definition`)
};

export const automation_code_key_where = /** @type {(inputs: Automation_Code_Key_WhereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Urval`)
};

export const automation_code_kind_scene = /** @type {(inputs: Automation_Code_Kind_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen`)
};

export const automation_code_kind_webhook = /** @type {(inputs: Automation_Code_Kind_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook`)
};

export const automation_code_macro_args = /** @type {(inputs: Automation_Code_Macro_ArgsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Fel antal argument till ”${i?.name}”`)
};

export const automation_code_missing_key = /** @type {(inputs: Automation_Code_Missing_KeyInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Saknar ”${i?.key}”`)
};

export const automation_code_needs_trigger = /** @type {(inputs: Automation_Code_Needs_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till en utlösare innan du aktiverar automatiseringen.`)
};

export const automation_code_one_of = /** @type {(inputs: Automation_Code_One_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Använd exakt en av ${i?.keys}`)
};

export const automation_code_rule_trigger = /** @type {(inputs: Automation_Code_Rule_TriggerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till en utlösare i regel ${i?.rule} innan du aktiverar den.`)
};

export const automation_code_unknown_day = /** @type {(inputs: Automation_Code_Unknown_DayInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`”${i?.value}” är ingen veckodag`)
};

export const automation_code_unknown_id = /** @type {(inputs: Automation_Code_Unknown_IdInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Inget element har id:t ”${i?.id}”`)
};

export const automation_code_unknown_key = /** @type {(inputs: Automation_Code_Unknown_KeyInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Okänd nyckel ”${i?.key}”`)
};

export const automation_code_unknown_macro = /** @type {(inputs: Automation_Code_Unknown_MacroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ingen definition heter ”${i?.name}”`)
};

export const automation_code_unknown_name = /** @type {(inputs: Automation_Code_Unknown_NameInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Inget heter ”${i?.name}”`)
};

export const automation_code_wrong_macro = /** @type {(inputs: Automation_Code_Wrong_MacroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`”${i?.name}” kan inte användas här`)
};

export const automation_condition_custom = /** @type {(inputs: Automation_Condition_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anpassad`)
};

export const automation_condition_custom_description = /** @type {(inputs: Automation_Condition_Custom_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollerar ett anpassat booleskt uttryck`)
};

export const automation_condition_device_state = /** @type {(inputs: Automation_Condition_Device_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetens tillstånd`)
};

export const automation_condition_device_state_description = /** @type {(inputs: Automation_Condition_Device_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollerar tillståndet för en enhet, grupp eller rum`)
};

export const automation_condition_invert = /** @type {(inputs: Automation_Condition_InvertInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Invertera villkoret`)
};

export const automation_condition_inverted = /** @type {(inputs: Automation_Condition_InvertedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`INTE (${i?.condition})`)
};

export const automation_condition_time_window = /** @type {(inputs: Automation_Condition_Time_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidsfönster`)
};

export const automation_condition_time_window_description = /** @type {(inputs: Automation_Condition_Time_Window_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Passerar under ett konfigurerat tidsintervall`)
};

export const automation_condition_weekday = /** @type {(inputs: Automation_Condition_WeekdayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Veckodag`)
};

export const automation_condition_weekday_description = /** @type {(inputs: Automation_Condition_Weekday_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Passerar på valda dagar`)
};

export const automation_editor_add_node = /** @type {(inputs: Automation_Editor_Add_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till nod`)
};

export const automation_editor_auto = /** @type {(inputs: Automation_Editor_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisk`)
};

export const automation_editor_change_icon = /** @type {(inputs: Automation_Editor_Change_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra ikon`)
};

export const automation_editor_code = /** @type {(inputs: Automation_Editor_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kod`)
};

export const automation_editor_copy_nodes = /** @type {(inputs: Automation_Editor_Copy_NodesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera markerade noder`)
};

export const automation_editor_copy_trigger_condition = /** @type {(inputs: Automation_Editor_Copy_Trigger_ConditionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera triggervillkor`)
};

export const automation_editor_delete_description = /** @type {(inputs: Automation_Editor_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}"? Det går inte att ångra.`)
};

export const automation_editor_delete_failed = /** @type {(inputs: Automation_Editor_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort automatiseringen.`)
};

export const automation_editor_delete_title = /** @type {(inputs: Automation_Editor_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort automatisering`)
};

export const automation_editor_edit = /** @type {(inputs: Automation_Editor_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera`)
};

export const automation_editor_fallback = /** @type {(inputs: Automation_Editor_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisering`)
};

export const automation_editor_fire_failed = /** @type {(inputs: Automation_Editor_Fire_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att aktivera avtryckaren.`)
};

export const automation_editor_fire_trigger = /** @type {(inputs: Automation_Editor_Fire_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utlös`)
};

export const automation_editor_free = /** @type {(inputs: Automation_Editor_FreeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fri`)
};

export const automation_editor_graph_aria = /** @type {(inputs: Automation_Editor_Graph_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatiseringsgraf`)
};

export const automation_editor_live = /** @type {(inputs: Automation_Editor_LiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Live`)
};

export const automation_editor_lock = /** @type {(inputs: Automation_Editor_LockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låsa`)
};

export const automation_editor_name_placeholder = /** @type {(inputs: Automation_Editor_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatiseringsnamn`)
};

export const automation_editor_paste = /** @type {(inputs: Automation_Editor_PasteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in noder`)
};

export const automation_editor_paste_nodes = /** @type {(inputs: Automation_Editor_Paste_NodesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in kopierade noder`)
};

export const automation_editor_save_failed = /** @type {(inputs: Automation_Editor_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara automatiseringen.`)
};

export const automation_editor_sort = /** @type {(inputs: Automation_Editor_SortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sortera`)
};

export const automation_editor_unlock = /** @type {(inputs: Automation_Editor_UnlockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låsa upp`)
};

export const automation_editor_visual = /** @type {(inputs: Automation_Editor_VisualInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visuell`)
};

export const automation_graph_input_required = /** @type {(inputs: Automation_Graph_Input_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslut en ingång från en utlösare`)
};

export const automation_graph_invalid_operator = /** @type {(inputs: Automation_Graph_Invalid_OperatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Operatören stöds inte`)
};

export const automation_node_action = /** @type {(inputs: Automation_Node_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Handling`)
};

export const automation_node_add_scene = /** @type {(inputs: Automation_Node_Add_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till scen`)
};

export const automation_node_advanced = /** @type {(inputs: Automation_Node_AdvancedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avancerad`)
};

export const automation_node_after = /** @type {(inputs: Automation_Node_AfterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Efter`)
};

export const automation_node_after_hour = /** @type {(inputs: Automation_Node_After_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Efter timme`)
};

export const automation_node_after_minute = /** @type {(inputs: Automation_Node_After_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Efter minut`)
};

export const automation_node_alarm_auto = /** @type {(inputs: Automation_Node_Alarm_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auto`)
};

export const automation_node_alarm_id_clear_placeholder = /** @type {(inputs: Automation_Node_Alarm_Id_Clear_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Larm-ID för att radera`)
};

export const automation_node_alarm_id_placeholder = /** @type {(inputs: Automation_Node_Alarm_Id_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Larm-ID (t.ex. hög luftfuktighet)`)
};

export const automation_node_alarm_message_placeholder = /** @type {(inputs: Automation_Node_Alarm_Message_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meddelande som visas på larmsidan`)
};

export const automation_node_alarm_one_shot = /** @type {(inputs: Automation_Node_Alarm_One_ShotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`One-shot`)
};

export const automation_node_before = /** @type {(inputs: Automation_Node_BeforeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Före`)
};

export const automation_node_before_hour = /** @type {(inputs: Automation_Node_Before_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Före timme`)
};

export const automation_node_before_minute = /** @type {(inputs: Automation_Node_Before_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Före minut`)
};

export const automation_node_condition = /** @type {(inputs: Automation_Node_ConditionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Villkor`)
};

export const automation_node_condition_expression = /** @type {(inputs: Automation_Node_Condition_ExpressionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillståndsuttryck`)
};

export const automation_node_cooldown = /** @type {(inputs: Automation_Node_CooldownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nedkylning`)
};

export const automation_node_cooldown_about = /** @type {(inputs: Automation_Node_Cooldown_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om trigger cooldown`)
};

export const automation_node_cooldown_help = /** @type {(inputs: Automation_Node_Cooldown_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Undertryck matchande händelser i det här fönstret.`)
};

export const automation_node_cooldown_short = /** @type {(inputs: Automation_Node_Cooldown_ShortInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`P: ${i?.duration}`)
};

export const automation_node_cron_placeholder = /** @type {(inputs: Automation_Node_Cron_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`* * * * * * (sek min tim man mån dow)`)
};

export const automation_node_custom_expression_placeholder = /** @type {(inputs: Automation_Node_Custom_Expression_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uttryck, t.ex. tid.timme >= 21`)
};

export const automation_node_deleted_scene = /** @type {(inputs: Automation_Node_Deleted_SceneInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Raderad scen (${i?.id})`)
};

export const automation_node_event_availability = /** @type {(inputs: Automation_Node_Event_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillgänglighet`)
};

export const automation_node_event_device_added = /** @type {(inputs: Automation_Node_Event_Device_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet har lagts till`)
};

export const automation_node_event_device_removed = /** @type {(inputs: Automation_Node_Event_Device_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten har tagits bort`)
};

export const automation_node_event_state_changed = /** @type {(inputs: Automation_Node_Event_State_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd förändrats`)
};

export const automation_node_event_value_placeholder = /** @type {(inputs: Automation_Node_Event_Value_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Händelsevärde (t.ex. enstaka)`)
};

export const automation_node_filter_type = /** @type {(inputs: Automation_Node_Filter_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const automation_node_grace = /** @type {(inputs: Automation_Node_GraceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Respittid`)
};

export const automation_node_grace_about = /** @type {(inputs: Automation_Node_Grace_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om utlösarens respittid`)
};

export const automation_node_grace_help = /** @type {(inputs: Automation_Node_Grace_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Håll denna utlösare aktiv så att OCH/ELLER kan kombinera den med senare händelser.`)
};

export const automation_node_grace_short = /** @type {(inputs: Automation_Node_Grace_ShortInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`R: ${i?.duration}`)
};

export const automation_node_hold = /** @type {(inputs: Automation_Node_HoldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varaktighet`)
};

export const automation_node_hold_about = /** @type {(inputs: Automation_Node_Hold_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om varaktighet`)
};

export const automation_node_hold_device = /** @type {(inputs: Automation_Node_Hold_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet för tidsvillkoret`)
};

export const automation_node_hold_help = /** @type {(inputs: Automation_Node_Hold_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utlöses när villkoret har varit sant så här länge, enligt enhetens aktuella tillstånd. Utlöses igen först när villkoret har varit falskt.`)
};

export const automation_node_hold_pending = /** @type {(inputs: Automation_Node_Hold_PendingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Utlöses om ${i?.duration}`)
};

export const automation_node_hours = /** @type {(inputs: Automation_Node_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`timmar`)
};

export const automation_node_kind = /** @type {(inputs: Automation_Node_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const automation_node_minutes = /** @type {(inputs: Automation_Node_MinutesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`minuter`)
};

export const automation_node_missing_scenes = /** @type {(inputs: Automation_Node_Missing_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Saknade scener`)
};

export const automation_node_move_down = /** @type {(inputs: Automation_Node_Move_DownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flytta ner`)
};

export const automation_node_move_up = /** @type {(inputs: Automation_Node_Move_UpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flytta upp`)
};

export const automation_node_no_scenes = /** @type {(inputs: Automation_Node_No_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga tillgängliga scener — skapa scener först.`)
};

export const automation_node_pick_device_configure = /** @type {(inputs: Automation_Node_Pick_Device_ConfigureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en enhet att konfigurera.`)
};

export const automation_node_removed = /** @type {(inputs: Automation_Node_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Borttagen`)
};

export const automation_node_schedule_at = /** @type {(inputs: Automation_Node_Schedule_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vid tidpunkten`)
};

export const automation_node_schedule_custom = /** @type {(inputs: Automation_Node_Schedule_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anpassad cron`)
};

export const automation_node_schedule_every = /** @type {(inputs: Automation_Node_Schedule_EveryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varje`)
};

export const automation_node_schedule_hour = /** @type {(inputs: Automation_Node_Schedule_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schemalägg timme`)
};

export const automation_node_schedule_interval = /** @type {(inputs: Automation_Node_Schedule_IntervalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schemalägg intervall`)
};

export const automation_node_schedule_minute = /** @type {(inputs: Automation_Node_Schedule_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schemalägg minut`)
};

export const automation_node_schedule_second = /** @type {(inputs: Automation_Node_Schedule_SecondInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schemalägg andra`)
};

export const automation_node_seconds = /** @type {(inputs: Automation_Node_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`sekunder`)
};

export const automation_node_select_action = /** @type {(inputs: Automation_Node_Select_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj åtgärd`)
};

export const automation_node_select_condition = /** @type {(inputs: Automation_Node_Select_ConditionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj villkor`)
};

export const automation_node_select_device = /** @type {(inputs: Automation_Node_Select_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj enhet`)
};

export const automation_node_select_effect = /** @type {(inputs: Automation_Node_Select_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj effekt`)
};

export const automation_node_select_event = /** @type {(inputs: Automation_Node_Select_EventInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj händelse`)
};

export const automation_node_select_property = /** @type {(inputs: Automation_Node_Select_PropertyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj egenskap`)
};

export const automation_node_select_scene = /** @type {(inputs: Automation_Node_Select_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj scen`)
};

export const automation_node_select_target = /** @type {(inputs: Automation_Node_Select_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj mål`)
};

export const automation_node_select_trigger = /** @type {(inputs: Automation_Node_Select_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj utlösare`)
};

export const automation_node_select_value = /** @type {(inputs: Automation_Node_Select_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj värde`)
};

export const automation_node_select_webhook = /** @type {(inputs: Automation_Node_Select_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj webhook`)
};

export const automation_node_severity = /** @type {(inputs: Automation_Node_SeverityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Allvarlighetsgrad`)
};

export const automation_node_severity_high = /** @type {(inputs: Automation_Node_Severity_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hög`)
};

export const automation_node_severity_low = /** @type {(inputs: Automation_Node_Severity_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låg`)
};

export const automation_node_severity_medium = /** @type {(inputs: Automation_Node_Severity_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medel`)
};

export const automation_node_simple = /** @type {(inputs: Automation_Node_SimpleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enkel`)
};

export const automation_node_trigger = /** @type {(inputs: Automation_Node_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utlösare`)
};

export const automation_node_value_placeholder = /** @type {(inputs: Automation_Node_Value_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`värde`)
};

export const automation_node_webhook_disabled = /** @type {(inputs: Automation_Node_Webhook_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverad`)
};

export const automation_node_webhook_enabled = /** @type {(inputs: Automation_Node_Webhook_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverad`)
};

export const automation_operator_and = /** @type {(inputs: Automation_Operator_AndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`OCH`)
};

export const automation_operator_delay = /** @type {(inputs: Automation_Operator_DelayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dröjsmål`)
};

export const automation_operator_or = /** @type {(inputs: Automation_Operator_OrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ELLER`)
};

export const automation_operator_title = /** @type {(inputs: Automation_Operator_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Operatör`)
};

export const automation_panel_close = /** @type {(inputs: Automation_Panel_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stäng`)
};

export const automation_panel_macro_hint = /** @type {(inputs: Automation_Panel_Macro_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noden använder en definition. Redigera den i kodvyn.`)
};

export const automation_review_definitions = /** @type {(inputs: Automation_Review_DefinitionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollera definitionerna i kodvyn.`)
};

export const automation_review_graph = /** @type {(inputs: Automation_Review_GraphInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollera hur stegen är kopplade.`)
};

export const automation_review_node = /** @type {(inputs: Automation_Review_NodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollera inställningarna för det här steget.`)
};

export const automation_review_reference = /** @type {(inputs: Automation_Review_ReferenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ett mål är inte tillgängligt. Välj ett annat.`)
};

export const automation_schedule_at_days = /** @type {(inputs: Automation_Schedule_At_DaysInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`På ${i?.time} på ${i?.days}`)
};

export const automation_schedule_every_day_at = /** @type {(inputs: Automation_Schedule_Every_Day_AtInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Varje dag kl ${i?.time}`)
};

export const automation_schedule_every_hours = /** @type {(inputs: Automation_Schedule_Every_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Varje timme`);
	return /** @type {LocalizedString} */ (`Varje ${i?.count} timme`)
	
};

export const automation_schedule_every_minutes = /** @type {(inputs: Automation_Schedule_Every_MinutesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Varje minut`);
	return /** @type {LocalizedString} */ (`Varje ${i?.count} minut`)
	
};

export const automation_schedule_every_seconds = /** @type {(inputs: Automation_Schedule_Every_SecondsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Varannan`);
	return /** @type {LocalizedString} */ (`Varje ${i?.count} sekund`)
	
};

export const automation_schedule_not_set = /** @type {(inputs: Automation_Schedule_Not_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte inställt`)
};

export const automation_state_clear_brightness = /** @type {(inputs: Automation_State_Clear_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar ljusstyrka`)
};

export const automation_state_clear_color = /** @type {(inputs: Automation_State_Clear_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar färg`)
};

export const automation_state_clear_color_temperature = /** @type {(inputs: Automation_State_Clear_Color_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar färgtemperatur`)
};

export const automation_state_clear_fan = /** @type {(inputs: Automation_State_Clear_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar fläkt`)
};

export const automation_state_clear_mode = /** @type {(inputs: Automation_State_Clear_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa läge`)
};

export const automation_state_clear_power = /** @type {(inputs: Automation_State_Clear_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar kraft`)
};

export const automation_state_clear_swing = /** @type {(inputs: Automation_State_Clear_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klart sving`)
};

export const automation_state_clear_target_temperature = /** @type {(inputs: Automation_State_Clear_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar måltemperatur`)
};

export const automation_state_clear_transition = /** @type {(inputs: Automation_State_Clear_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tydlig övergång`)
};

export const automation_state_color_temperature = /** @type {(inputs: Automation_State_Color_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färgtemperatur`)
};

export const automation_state_fan = /** @type {(inputs: Automation_State_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fläkt`)
};

export const automation_state_mode = /** @type {(inputs: Automation_State_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läge`)
};

export const automation_state_no_capabilities = /** @type {(inputs: Automation_State_No_CapabilitiesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Target har inga inställbara tillståndsmöjligheter.`)
};

export const automation_state_power = /** @type {(inputs: Automation_State_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På/av`)
};

export const automation_state_select_fan = /** @type {(inputs: Automation_State_Select_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj fläkt`)
};

export const automation_state_select_mode = /** @type {(inputs: Automation_State_Select_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj läge`)
};

export const automation_state_select_swing = /** @type {(inputs: Automation_State_Select_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj gunga`)
};

export const automation_state_set = /** @type {(inputs: Automation_State_SetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppsättning`)
};

export const automation_state_swing = /** @type {(inputs: Automation_State_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Svänga`)
};

export const automation_state_target_temperature = /** @type {(inputs: Automation_State_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Måltemperatur`)
};

export const automation_state_transition = /** @type {(inputs: Automation_State_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång`)
};

export const automation_state_transition_seconds = /** @type {(inputs: Automation_State_Transition_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång sekunder`)
};

export const automation_summary_activate_scene = /** @type {(inputs: Automation_Summary_Activate_SceneInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aktivera ${i?.scene}`)
};

export const automation_summary_availability = /** @type {(inputs: Automation_Summary_AvailabilityInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Tillgänglighet för ${i?.device}`)
};

export const automation_summary_change_value = /** @type {(inputs: Automation_Summary_Change_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.field} ${i?.amount} på ${i?.target}`)
};

export const automation_summary_clear_alarm = /** @type {(inputs: Automation_Summary_Clear_AlarmInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Rensa larm ${i?.alarm}`)
};

export const automation_summary_configure = /** @type {(inputs: Automation_Summary_ConfigureInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Konfigurera ${i?.device}`)
};

export const automation_summary_cycle_current = /** @type {(inputs: Automation_Summary_Cycle_CurrentInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nu: ${i?.scene}`)
};

export const automation_summary_cycle_scenes = /** @type {(inputs: Automation_Summary_Cycle_ScenesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Växla mellan ${i?.count} scen`);
	return /** @type {LocalizedString} */ (`Växla mellan ${i?.count} scener`)
	
};

export const automation_summary_device_event = /** @type {(inputs: Automation_Summary_Device_EventInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.event} på ${i?.device}`)
};

export const automation_summary_raise_alarm = /** @type {(inputs: Automation_Summary_Raise_AlarmInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Larm: ${i?.message}`)
};

export const automation_summary_run_effect = /** @type {(inputs: Automation_Summary_Run_EffectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.effect} på ${i?.target}`)
};

export const automation_summary_toggle = /** @type {(inputs: Automation_Summary_ToggleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Växla ${i?.target}`)
};

export const automation_summary_uses_macro = /** @type {(inputs: Automation_Summary_Uses_MacroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Använder ${i?.name}`)
};

export const automation_summary_webhook = /** @type {(inputs: Automation_Summary_WebhookInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Webhook ${i?.name}`)
};

export const automation_timing_immediate = /** @type {(inputs: Automation_Timing_ImmediateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Omedelbar`)
};

export const automation_trigger_availability = /** @type {(inputs: Automation_Trigger_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillgänglighet`)
};

export const automation_trigger_availability_description = /** @type {(inputs: Automation_Trigger_Availability_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs när en enhet går online eller offline`)
};

export const automation_trigger_custom = /** @type {(inputs: Automation_Trigger_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anpassad`)
};

export const automation_trigger_custom_description = /** @type {(inputs: Automation_Trigger_Custom_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs när ett anpassat händelseuttryck matchar`)
};

export const automation_trigger_device_event = /** @type {(inputs: Automation_Trigger_Device_EventInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetshändelse`)
};

export const automation_trigger_device_event_description = /** @type {(inputs: Automation_Trigger_Device_Event_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs vid tillfälliga händelser på en enhet`)
};

export const automation_trigger_device_state = /** @type {(inputs: Automation_Trigger_Device_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändring av enhetstillstånd`)
};

export const automation_trigger_device_state_description = /** @type {(inputs: Automation_Trigger_Device_State_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs när ett rapporterat enhetsvärde ändras`)
};

export const automation_trigger_prompt = /** @type {(inputs: Automation_Trigger_PromptInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`När ska den här automatiseringen köras?`)
};

export const automation_trigger_schedule = /** @type {(inputs: Automation_Trigger_ScheduleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schema`)
};

export const automation_trigger_schedule_description = /** @type {(inputs: Automation_Trigger_Schedule_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs åt gången eller upprepande intervall`)
};

export const automation_trigger_webhook = /** @type {(inputs: Automation_Trigger_WebhookInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inkommande webhook`)
};

export const automation_trigger_webhook_description = /** @type {(inputs: Automation_Trigger_Webhook_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs när ett externt system anropar en webhook`)
};

export const automation_validation_action_required = /** @type {(inputs: Automation_Validation_Action_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en åtgärd`)
};

export const automation_validation_alarm_id_required = /** @type {(inputs: Automation_Validation_Alarm_Id_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in ett larm-ID`)
};

export const automation_validation_button_as_state = /** @type {(inputs: Automation_Validation_Button_As_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Knapptryckningar kräver en utlösare av typen Enhetshändelse.`)
};

export const automation_validation_button_required = /** @type {(inputs: Automation_Validation_Button_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en enhet som rapporterar knapptryckningar.`)
};

export const automation_validation_change_mode_invalid = /** @type {(inputs: Automation_Validation_Change_Mode_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läget måste vara absolut eller procent`)
};

export const automation_validation_condition_required = /** @type {(inputs: Automation_Validation_Condition_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett villkor`)
};

export const automation_validation_cron_required = /** @type {(inputs: Automation_Validation_Cron_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett cron-uttryck`)
};

export const automation_validation_delta_non_zero = /** @type {(inputs: Automation_Validation_Delta_Non_ZeroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sätt ett delta som inte är noll`)
};

export const automation_validation_device_required = /** @type {(inputs: Automation_Validation_Device_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en enhet`)
};

export const automation_validation_effect_required = /** @type {(inputs: Automation_Validation_Effect_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en effekt`)
};

export const automation_validation_event_required = /** @type {(inputs: Automation_Validation_Event_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en händelse`)
};

export const automation_validation_event_unsupported = /** @type {(inputs: Automation_Validation_Event_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en tryckning som knappen stöder.`)
};

export const automation_validation_expression_required = /** @type {(inputs: Automation_Validation_Expression_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett uttryck`)
};

export const automation_validation_field_required = /** @type {(inputs: Automation_Validation_Field_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett fält`)
};

export const automation_validation_filter_number_operator_type = /** @type {(inputs: Automation_Validation_Filter_Number_Operator_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd siffror med numeriska jämförelser`)
};

export const automation_validation_filter_path_required = /** @type {(inputs: Automation_Validation_Filter_Path_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in varje filterväg`)
};

export const automation_validation_filter_text_operator_type = /** @type {(inputs: Automation_Validation_Filter_Text_Operator_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd text med textjämförelser`)
};

export const automation_validation_filter_value_required = /** @type {(inputs: Automation_Validation_Filter_Value_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in varje filtervärde`)
};

export const automation_validation_filter_value_type_required = /** @type {(inputs: Automation_Validation_Filter_Value_Type_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in varje filtervärdestyp`)
};

export const automation_validation_interval_positive = /** @type {(inputs: Automation_Validation_Interval_PositiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in ett positivt intervall`)
};

export const automation_validation_invalid_state_field = /** @type {(inputs: Automation_Validation_Invalid_State_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en tillståndsegenskap som finns för det här målet.`)
};

export const automation_validation_json_invalid = /** @type {(inputs: Automation_Validation_Json_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Data måste vara giltig JSON`)
};

export const automation_validation_property_required = /** @type {(inputs: Automation_Validation_Property_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en fastighet`)
};

export const automation_validation_rules_required = /** @type {(inputs: Automation_Validation_Rules_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till minst en regel`)
};

export const automation_validation_scene_reference_invalid = /** @type {(inputs: Automation_Validation_Scene_Reference_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ogiltig scenreferens`)
};

export const automation_validation_scenes_minimum = /** @type {(inputs: Automation_Validation_Scenes_MinimumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till minst två scener`)
};

export const automation_validation_setting_invalid = /** @type {(inputs: Automation_Validation_Setting_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ogiltig inställning`)
};

export const automation_validation_setting_value_invalid = /** @type {(inputs: Automation_Validation_Setting_Value_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ogiltigt inställningsvärde`)
};

export const automation_validation_settings_required = /** @type {(inputs: Automation_Validation_Settings_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till minst en inställning`)
};

export const automation_validation_target_required = /** @type {(inputs: Automation_Validation_Target_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett mål`)
};

export const automation_validation_trigger_required = /** @type {(inputs: Automation_Validation_Trigger_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en utlösare`)
};

export const automation_validation_value_required = /** @type {(inputs: Automation_Validation_Value_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett värde`)
};

export const automation_validation_webhook_required = /** @type {(inputs: Automation_Validation_Webhook_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en webhook`)
};

export const automation_webhook_add_filter = /** @type {(inputs: Automation_Webhook_Add_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till filter`)
};

export const automation_webhook_filter_path_aria = /** @type {(inputs: Automation_Webhook_Filter_Path_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook filter sökväg`)
};

export const automation_webhook_filter_value_aria = /** @type {(inputs: Automation_Webhook_Filter_Value_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook filtervärde`)
};

export const automation_webhook_filters = /** @type {(inputs: Automation_Webhook_FiltersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Filter`)
};

export const automation_webhook_operator = /** @type {(inputs: Automation_Webhook_OperatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Operatör`)
};

export const automation_webhook_operator_at_least = /** @type {(inputs: Automation_Webhook_Operator_At_LeastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtminstone`)
};

export const automation_webhook_operator_at_most = /** @type {(inputs: Automation_Webhook_Operator_At_MostInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högst`)
};

export const automation_webhook_operator_contains = /** @type {(inputs: Automation_Webhook_Operator_ContainsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Innehåller`)
};

export const automation_webhook_operator_ends_with = /** @type {(inputs: Automation_Webhook_Operator_Ends_WithInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slutar med`)
};

export const automation_webhook_operator_equals = /** @type {(inputs: Automation_Webhook_Operator_EqualsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lika`)
};

export const automation_webhook_operator_exists = /** @type {(inputs: Automation_Webhook_Operator_ExistsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Finns`)
};

export const automation_webhook_operator_greater_than = /** @type {(inputs: Automation_Webhook_Operator_Greater_ThanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Större än`)
};

export const automation_webhook_operator_less_than = /** @type {(inputs: Automation_Webhook_Operator_Less_ThanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mindre än`)
};

export const automation_webhook_operator_not_equals = /** @type {(inputs: Automation_Webhook_Operator_Not_EqualsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Är inte lika`)
};

export const automation_webhook_operator_not_exists = /** @type {(inputs: Automation_Webhook_Operator_Not_ExistsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Finns inte`)
};

export const automation_webhook_operator_starts_with = /** @type {(inputs: Automation_Webhook_Operator_Starts_WithInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Börjar med`)
};

export const automation_webhook_path = /** @type {(inputs: Automation_Webhook_PathInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`JSON sökväg`)
};

export const automation_webhook_remove_filter = /** @type {(inputs: Automation_Webhook_Remove_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort filtret`)
};

export const automation_webhook_source_body = /** @type {(inputs: Automation_Webhook_Source_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kropp`)
};

export const automation_webhook_source_header = /** @type {(inputs: Automation_Webhook_Source_HeaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rubrik`)
};

export const automation_webhook_source_query = /** @type {(inputs: Automation_Webhook_Source_QueryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fråga`)
};

export const automation_webhook_type_boolean = /** @type {(inputs: Automation_Webhook_Type_BooleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Boolesk`)
};

export const automation_webhook_type_null = /** @type {(inputs: Automation_Webhook_Type_NullInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nullvärde`)
};

export const automation_webhook_type_number = /** @type {(inputs: Automation_Webhook_Type_NumberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Antal`)
};

export const automation_webhook_type_text = /** @type {(inputs: Automation_Webhook_Type_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Text`)
};

export const automation_webhook_value = /** @type {(inputs: Automation_Webhook_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Värde`)
};

export const automations_action_count = /** @type {(inputs: Automations_Action_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} åtgärd`);
	return /** @type {LocalizedString} */ (`${i?.count} åtgärder`)
	
};

export const automations_column_composition = /** @type {(inputs: Automations_Column_CompositionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Innehåll`)
};

export const automations_column_created_by = /** @type {(inputs: Automations_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapad av`)
};

export const automations_column_last_triggered = /** @type {(inputs: Automations_Column_Last_TriggeredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senast körd`)
};

export const automations_column_meta = /** @type {(inputs: Automations_Column_MetaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noder`)
};

export const automations_column_name = /** @type {(inputs: Automations_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const automations_create = /** @type {(inputs: Automations_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa automatisering`)
};

export const automations_create_description = /** @type {(inputs: Automations_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Du kan sedan ange när den ska köras och vad den ska göra i grafredigeraren.`)
};

export const automations_create_first = /** @type {(inputs: Automations_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa din första automatisering`)
};

export const automations_create_more = /** @type {(inputs: Automations_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa fler`)
};

export const automations_create_short = /** @type {(inputs: Automations_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

export const automations_creating = /** @type {(inputs: Automations_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapar…`)
};

export const automations_delete_description = /** @type {(inputs: Automations_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}"? Det går inte att ångra.`)
};

export const automations_delete_many_description = /** @type {(inputs: Automations_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta tar permanent bort de valda automatiseringarna och deras noder. Det går inte att ångra.`)
};

export const automations_delete_many_title = /** @type {(inputs: Automations_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} automatisering?`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} automatiseringar?`)
	
};

export const automations_delete_title = /** @type {(inputs: Automations_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort automatisering`)
};

export const automations_disable = /** @type {(inputs: Automations_DisableInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Inaktivera ${i?.name}`)
};

export const automations_edit = /** @type {(inputs: Automations_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera automatisering`)
};

export const automations_empty = /** @type {(inputs: Automations_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga automatiseringar`)
};

export const automations_enable = /** @type {(inputs: Automations_EnableInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aktivera ${i?.name}`)
};

export const automations_error_create = /** @type {(inputs: Automations_Error_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa automatiseringen.`)
};

export const automations_error_delete = /** @type {(inputs: Automations_Error_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort automatiseringen.`)
};

export const automations_error_delete_many = /** @type {(inputs: Automations_Error_Delete_ManyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort automatiseringarna.`)
};

export const automations_error_icon = /** @type {(inputs: Automations_Error_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ändra ikonen.`)
};

export const automations_error_rename = /** @type {(inputs: Automations_Error_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att byta namn på automatiseringen.`)
};

export const automations_error_toggle = /** @type {(inputs: Automations_Error_ToggleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att växla automatiseringen.`)
};

export const automations_filter_action = /** @type {(inputs: Automations_Filter_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtgärd`)
};

export const automations_filter_device = /** @type {(inputs: Automations_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const automations_filter_empty = /** @type {(inputs: Automations_Filter_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga noder`)
};

export const automations_filter_enabled = /** @type {(inputs: Automations_Filter_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverad`)
};

export const automations_filter_scene = /** @type {(inputs: Automations_Filter_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen`)
};

export const automations_filter_trigger = /** @type {(inputs: Automations_Filter_TriggerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utlösare`)
};

export const automations_fired = /** @type {(inputs: Automations_FiredInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Körd ${i?.time}`)
};

export const automations_manage = /** @type {(inputs: Automations_ManageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hantera`)
};

export const automations_name_placeholder = /** @type {(inputs: Automations_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatiseringsnamn`)
};

export const automations_no_match = /** @type {(inputs: Automations_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga automatiseringar matchar dina filter.`)
};

export const automations_node_count = /** @type {(inputs: Automations_Node_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} nod`);
	return /** @type {LocalizedString} */ (`${i?.count} noder`)
	
};

export const automations_operator_count = /** @type {(inputs: Automations_Operator_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} operatör`);
	return /** @type {LocalizedString} */ (`${i?.count} operatörer`)
	
};

export const automations_search = /** @type {(inputs: Automations_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland automatiseringar…`)
};

export const automations_select = /** @type {(inputs: Automations_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välj ${i?.name}`)
};

export const automations_title = /** @type {(inputs: Automations_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatiseringar`)
};

export const automations_trigger_count = /** @type {(inputs: Automations_Trigger_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} utlösare`);
	return /** @type {LocalizedString} */ (`${i?.count} utlösare`)
	
};

export const automations_trigger_event = /** @type {(inputs: Automations_Trigger_EventInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Händelse`)
};

export const automations_trigger_schedule = /** @type {(inputs: Automations_Trigger_ScheduleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schema`)
};

export const button_action_at = /** @type {(inputs: Button_Action_AtInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`på ${i?.time}`)
};

export const button_last_action = /** @type {(inputs: Button_Last_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sista åtgärden`)
};

export const button_last_seen = /** @type {(inputs: Button_Last_SeenInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senast sett: ${i?.time}`)
};

export const button_no_action = /** @type {(inputs: Button_No_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen åtgärd registrerad`)
};

export const claude_choose_model = /** @type {(inputs: Claude_Choose_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en modell`)
};

export const claude_connect_managed = /** @type {(inputs: Claude_Connect_ManagedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive använder den token som anges i miljön.`)
};

export const claude_connect_model = /** @type {(inputs: Claude_Connect_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en modell från listan som Claude tillhandahåller.`)
};

export const claude_connect_save = /** @type {(inputs: Claude_Connect_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera och spara integrationen för att visa Assistent i sidomenyn.`)
};

export const claude_connect_token = /** @type {(inputs: Claude_Connect_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kör claude setup-token på din dator och klistra in token här.`)
};

export const claude_model = /** @type {(inputs: Claude_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modell`)
};

export const claude_models_failed = /** @type {(inputs: Claude_Models_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte läsa in modeller`)
};

export const claude_token = /** @type {(inputs: Claude_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Setup-token`)
};

export const claude_token_keep = /** @type {(inputs: Claude_Token_KeepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Token sparad. Lämna tomt för att behålla`)
};

export const cleaning_add_landmark = /** @type {(inputs: Cleaning_Add_LandmarkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till referenspunkt`)
};

export const cleaning_align = /** @type {(inputs: Cleaning_AlignInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Justera karta`)
};

export const cleaning_alignment_load_failed = /** @type {(inputs: Cleaning_Alignment_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte läsa in kartjusteringen.`)
};

export const cleaning_alignment_save_failed = /** @type {(inputs: Cleaning_Alignment_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte spara kartjusteringen.`)
};

export const cleaning_area_cleaned = /** @type {(inputs: Cleaning_Area_CleanedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städad yta`)
};

export const cleaning_clean = /** @type {(inputs: Cleaning_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städa…`)
};

export const cleaning_clean_sensors = /** @type {(inputs: Cleaning_Clean_SensorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rengör sensorer`)
};

export const cleaning_clean_sensors_soon = /** @type {(inputs: Cleaning_Clean_Sensors_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rengör sensorerna snart`)
};

export const cleaning_control = /** @type {(inputs: Cleaning_ControlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Styr städning`)
};

export const cleaning_create_floorplan = /** @type {(inputs: Cleaning_Create_FloorplanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa planritning`)
};

export const cleaning_current_task = /** @type {(inputs: Cleaning_Current_TaskInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pågående städning`)
};

export const cleaning_diagnostics = /** @type {(inputs: Cleaning_DiagnosticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Diagnostik`)
};

export const cleaning_dock = /** @type {(inputs: Cleaning_DockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Till laddstationen`)
};

export const cleaning_dreame_rooms = /** @type {(inputs: Cleaning_Dreame_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dreame-rum`)
};

export const cleaning_elapsed = /** @type {(inputs: Cleaning_ElapsedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förfluten tid`)
};

export const cleaning_empty_bin = /** @type {(inputs: Cleaning_Empty_BinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Töm dammbehållaren`)
};

export const cleaning_estimated_progress = /** @type {(inputs: Cleaning_Estimated_ProgressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppskattat städförlopp`)
};

export const cleaning_external = /** @type {(inputs: Cleaning_ExternalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Startad utanför Hive`)
};

export const cleaning_external_origin = /** @type {(inputs: Cleaning_External_OriginInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utanför Hive`)
};

export const cleaning_failed = /** @type {(inputs: Cleaning_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städbegäran misslyckades.`)
};

export const cleaning_filter = /** @type {(inputs: Cleaning_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Filter`)
};

export const cleaning_high = /** @type {(inputs: Cleaning_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hög`)
};

export const cleaning_history = /** @type {(inputs: Cleaning_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städhistorik`)
};

export const cleaning_hive_rooms = /** @type {(inputs: Cleaning_Hive_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive-rum`)
};

export const cleaning_landmark_number = /** @type {(inputs: Cleaning_Landmark_NumberInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Landmärke ${i?.number}`)
};

export const cleaning_landmark_partner = /** @type {(inputs: Cleaning_Landmark_PartnerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Placera landmärke ${i?.number} på ${i?.map}`)
};

export const cleaning_last_seen = /** @type {(inputs: Cleaning_Last_SeenInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senast sedd ${i?.time}`)
};

export const cleaning_link_rooms = /** @type {(inputs: Cleaning_Link_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koppla rum`)
};

export const cleaning_load_more = /** @type {(inputs: Cleaning_Load_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa fler`)
};

export const cleaning_locate = /** @type {(inputs: Cleaning_LocateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hitta`)
};

export const cleaning_low = /** @type {(inputs: Cleaning_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låg`)
};

export const cleaning_main_brush = /** @type {(inputs: Cleaning_Main_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Huvudborste`)
};

export const cleaning_maintenance = /** @type {(inputs: Cleaning_MaintenanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Underhåll`)
};

export const cleaning_manufacturer = /** @type {(inputs: Cleaning_ManufacturerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillverkare`)
};

export const cleaning_map = /** @type {(inputs: Cleaning_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Robotkarta`)
};

export const cleaning_map_dock = /** @type {(inputs: Cleaning_Map_DockInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddstation`)
};

export const cleaning_map_name = /** @type {(inputs: Cleaning_Map_NameInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Karta ${i?.id}`)
};

export const cleaning_map_room = /** @type {(inputs: Cleaning_Map_RoomInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Rum ${i?.id}`)
};

export const cleaning_map_select = /** @type {(inputs: Cleaning_Map_SelectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj sparad karta`)
};

export const cleaning_map_title = /** @type {(inputs: Cleaning_Map_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dreame-karta`)
};

export const cleaning_map_zoom_in = /** @type {(inputs: Cleaning_Map_Zoom_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zooma in`)
};

export const cleaning_map_zoom_out = /** @type {(inputs: Cleaning_Map_Zoom_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zooma ut`)
};

export const cleaning_mark_cleaned = /** @type {(inputs: Cleaning_Mark_CleanedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markera som rengjord`)
};

export const cleaning_mark_replaced = /** @type {(inputs: Cleaning_Mark_ReplacedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markera som utbytt`)
};

export const cleaning_medium = /** @type {(inputs: Cleaning_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medel`)
};

export const cleaning_missing_room = /** @type {(inputs: Cleaning_Missing_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Saknat rum`)
};

export const cleaning_model = /** @type {(inputs: Cleaning_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modell`)
};

export const cleaning_model_id = /** @type {(inputs: Cleaning_Model_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modell-ID`)
};

export const cleaning_no_available = /** @type {(inputs: Cleaning_No_AvailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga dammsugare tillgängliga.`)
};

export const cleaning_no_history = /** @type {(inputs: Cleaning_No_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen städhistorik.`)
};

export const cleaning_options = /** @type {(inputs: Cleaning_OptionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städalternativ`)
};

export const cleaning_overlay = /** @type {(inputs: Cleaning_OverlayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Överlägg`)
};

export const cleaning_pause = /** @type {(inputs: Cleaning_PauseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pausa`)
};

export const cleaning_place_landmark = /** @type {(inputs: Cleaning_Place_LandmarkInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Placera landmärke ${i?.number}`)
};

export const cleaning_position_unavailable = /** @type {(inputs: Cleaning_Position_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Position saknas`)
};

export const cleaning_progress = /** @type {(inputs: Cleaning_ProgressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städförlopp`)
};

export const cleaning_quiet = /** @type {(inputs: Cleaning_QuietInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tyst`)
};

export const cleaning_remaining = /** @type {(inputs: Cleaning_RemainingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Återstår`)
};

export const cleaning_repeats = /** @type {(inputs: Cleaning_RepeatsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Antal pass`)
};

export const cleaning_replace = /** @type {(inputs: Cleaning_ReplaceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ersätt städning`)
};

export const cleaning_replace_filter = /** @type {(inputs: Cleaning_Replace_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt filter`)
};

export const cleaning_replace_filter_soon = /** @type {(inputs: Cleaning_Replace_Filter_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt filtret snart`)
};

export const cleaning_replace_main_brush = /** @type {(inputs: Cleaning_Replace_Main_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt huvudborste`)
};

export const cleaning_replace_main_brush_soon = /** @type {(inputs: Cleaning_Replace_Main_Brush_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt huvudborsten snart`)
};

export const cleaning_replace_side_brush = /** @type {(inputs: Cleaning_Replace_Side_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt sidoborste`)
};

export const cleaning_replace_side_brush_soon = /** @type {(inputs: Cleaning_Replace_Side_Brush_SoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt sidoborsten snart`)
};

export const cleaning_replace_title = /** @type {(inputs: Cleaning_Replace_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ersätt pågående städning?`)
};

export const cleaning_resume = /** @type {(inputs: Cleaning_ResumeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fortsätt`)
};

export const cleaning_robot = /** @type {(inputs: Cleaning_RobotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dammsugare`)
};

export const cleaning_robot_settings = /** @type {(inputs: Cleaning_Robot_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Robotens inställningar`)
};

export const cleaning_rooms = /** @type {(inputs: Cleaning_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const cleaning_rotate_left = /** @type {(inputs: Cleaning_Rotate_LeftInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rotera kartan åt vänster`)
};

export const cleaning_rotate_right = /** @type {(inputs: Cleaning_Rotate_RightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rotera kartan åt höger`)
};

export const cleaning_select_robot = /** @type {(inputs: Cleaning_Select_RobotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj dammsugare`)
};

export const cleaning_selection_changed = /** @type {(inputs: Cleaning_Selection_ChangedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rummen har ändrats. Kontrollera ditt val.`)
};

export const cleaning_sensors = /** @type {(inputs: Cleaning_SensorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sensorer`)
};

export const cleaning_shared_rooms = /** @type {(inputs: Cleaning_Shared_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dessa rum delar ett städområde.`)
};

export const cleaning_show_on_map = /** @type {(inputs: Cleaning_Show_On_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa dammsugaren på Hive-kartan`)
};

export const cleaning_side_brush = /** @type {(inputs: Cleaning_Side_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sidoborste`)
};

export const cleaning_standard = /** @type {(inputs: Cleaning_StandardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Standard`)
};

export const cleaning_start = /** @type {(inputs: Cleaning_StartInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Starta städning`)
};

export const cleaning_start_new = /** @type {(inputs: Cleaning_Start_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Starta ny`)
};

export const cleaning_status_attention = /** @type {(inputs: Cleaning_Status_AttentionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Behöver åtgärdas`)
};

export const cleaning_status_cancelled = /** @type {(inputs: Cleaning_Status_CancelledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stoppad`)
};

export const cleaning_status_cleaning = /** @type {(inputs: Cleaning_Status_CleaningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städar`)
};

export const cleaning_status_completed = /** @type {(inputs: Cleaning_Status_CompletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slutförd`)
};

export const cleaning_status_docked = /** @type {(inputs: Cleaning_Status_DockedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dockad`)
};

export const cleaning_status_ended = /** @type {(inputs: Cleaning_Status_EndedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avslutad · okänt resultat`)
};

export const cleaning_status_failed = /** @type {(inputs: Cleaning_Status_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Misslyckades`)
};

export const cleaning_status_idle = /** @type {(inputs: Cleaning_Status_IdleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiv`)
};

export const cleaning_status_offline = /** @type {(inputs: Cleaning_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Frånkopplad`)
};

export const cleaning_status_paused = /** @type {(inputs: Cleaning_Status_PausedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pausad`)
};

export const cleaning_status_returning = /** @type {(inputs: Cleaning_Status_ReturningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Återvänder`)
};

export const cleaning_status_starting = /** @type {(inputs: Cleaning_Status_StartingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Startar`)
};

export const cleaning_status_stopping = /** @type {(inputs: Cleaning_Status_StoppingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stoppar`)
};

export const cleaning_status_unknown = /** @type {(inputs: Cleaning_Status_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Okänd`)
};

export const cleaning_stop = /** @type {(inputs: Cleaning_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stoppa`)
};

export const cleaning_strong = /** @type {(inputs: Cleaning_StrongInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stark`)
};

export const cleaning_suction = /** @type {(inputs: Cleaning_SuctionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sugkraft`)
};

export const cleaning_title = /** @type {(inputs: Cleaning_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Städning`)
};

export const cleaning_turbo = /** @type {(inputs: Cleaning_TurboInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Turbo`)
};

export const cleaning_water = /** @type {(inputs: Cleaning_WaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vatten`)
};

export const cleaning_whole_apartment = /** @type {(inputs: Cleaning_Whole_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hela lägenheten`)
};

export const color_picker_aria = /** @type {(inputs: Color_Picker_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nyans och mättnad`)
};

export const common_add_to = /** @type {(inputs: Common_Add_ToInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till`)
};

export const common_back = /** @type {(inputs: Common_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillbaka`)
};

export const common_brand_name = /** @type {(inputs: Common_Brand_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Saffron Hive`)
};

export const common_cancel = /** @type {(inputs: Common_CancelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avbryt`)
};

export const common_clear = /** @type {(inputs: Common_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa`)
};

export const common_close = /** @type {(inputs: Common_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nära`)
};

export const common_complete = /** @type {(inputs: Common_CompleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Komplett`)
};

export const common_confirm = /** @type {(inputs: Common_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräfta`)
};

export const common_continue = /** @type {(inputs: Common_ContinueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fortsätt`)
};

export const common_copied = /** @type {(inputs: Common_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopierade!`)
};

export const common_copy = /** @type {(inputs: Common_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera`)
};

export const common_copy_id = /** @type {(inputs: Common_Copy_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera ID`)
};

export const common_delete = /** @type {(inputs: Common_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Radera`)
};

export const common_disable = /** @type {(inputs: Common_DisableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktivera`)
};

export const common_dismiss = /** @type {(inputs: Common_DismissInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avfärda`)
};

export const common_edit = /** @type {(inputs: Common_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera`)
};

export const common_enable = /** @type {(inputs: Common_EnableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera`)
};

export const common_error_generic = /** @type {(inputs: Common_Error_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Något gick fel.`)
};

export const common_error_load_data = /** @type {(inputs: Common_Error_Load_DataInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att läsa in data.`)
};

export const common_error_server_unreachable = /** @type {(inputs: Common_Error_Server_UnreachableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan inte nå Hive. Kontrollera anslutningen och försök igen.`)
};

export const common_error_try_again = /** @type {(inputs: Common_Error_Try_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Försök igen eller gå tillbaka till instrumentpanelen.`)
};

export const common_in_progress = /** @type {(inputs: Common_In_ProgressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pågår`)
};

export const common_loading = /** @type {(inputs: Common_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar…`)
};

export const common_no = /** @type {(inputs: Common_NoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nej`)
};

export const common_paste = /** @type {(inputs: Common_PasteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in`)
};

export const common_pause = /** @type {(inputs: Common_PauseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pausa`)
};

export const common_remove = /** @type {(inputs: Common_RemoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort`)
};

export const common_rename = /** @type {(inputs: Common_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt namn`)
};

export const common_resume = /** @type {(inputs: Common_ResumeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fortsätt`)
};

export const common_save = /** @type {(inputs: Common_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spara`)
};

export const common_saving = /** @type {(inputs: Common_SavingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sparande…`)
};

export const common_search = /** @type {(inputs: Common_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök…`)
};

export const common_search_clear = /** @type {(inputs: Common_Search_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa sökning`)
};

export const common_select = /** @type {(inputs: Common_SelectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välja`)
};

export const common_successful = /** @type {(inputs: Common_SuccessfulInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lyckad`)
};

export const common_supported = /** @type {(inputs: Common_SupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stöds`)
};

export const common_time_hour_placeholder = /** @type {(inputs: Common_Time_Hour_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`TT`)
};

export const common_time_minute_placeholder = /** @type {(inputs: Common_Time_Minute_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MM`)
};

export const common_time_second_placeholder = /** @type {(inputs: Common_Time_Second_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SS`)
};

export const common_try_again = /** @type {(inputs: Common_Try_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Försök igen`)
};

export const common_unknown_value = /** @type {(inputs: Common_Unknown_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Okänd (${i?.value})`)
};

export const common_unsupported = /** @type {(inputs: Common_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stöds inte`)
};

export const common_uploading = /** @type {(inputs: Common_UploadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar upp…`)
};

export const common_yes = /** @type {(inputs: Common_YesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ja`)
};

export const connection_attention = /** @type {(inputs: Connection_AttentionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Misslyckades`)
};

export const connection_authentication_failed = /** @type {(inputs: Connection_Authentication_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Autentiseringen misslyckades. Kontrollera inloggningsuppgifterna.`)
};

export const connection_configuration = /** @type {(inputs: Connection_ConfigurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollera de sparade anslutningsinställningarna.`)
};

export const connection_connected = /** @type {(inputs: Connection_ConnectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ansluten`)
};

export const connection_connecting = /** @type {(inputs: Connection_ConnectingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ansluter`)
};

export const connection_discovery = /** @type {(inputs: Connection_DiscoveryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Söker efter enheter`)
};

export const connection_dns = /** @type {(inputs: Connection_DnsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`DNS-uppslaget misslyckades.`)
};

export const connection_failed = /** @type {(inputs: Connection_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslutning misslyckades.`)
};

export const connection_local_only = /** @type {(inputs: Connection_Local_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Endast lokalt`)
};

export const connection_retry_now = /** @type {(inputs: Connection_Retry_NowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Försök nu`)
};

export const connection_settings = /** @type {(inputs: Connection_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslutningsinställningar`)
};

export const connection_subscription = /** @type {(inputs: Connection_SubscriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tuyas molnplan har gått ut. Förnya för att synka enheter.`)
};

export const connection_test = /** @type {(inputs: Connection_TestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Testa anslutningen`)
};

export const connection_timeout = /** @type {(inputs: Connection_TimeoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslutningen tog timeout.`)
};

export const connection_tls_failed = /** @type {(inputs: Connection_Tls_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Den säkra anslutningen kunde inte upprättas.`)
};

export const connection_unavailable = /** @type {(inputs: Connection_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Integrationen är inte tillgänglig.`)
};

export const connection_unconfigured = /** @type {(inputs: Connection_UnconfiguredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Integrationen är inte konfigurerad.`)
};

export const connection_unreachable = /** @type {(inputs: Connection_UnreachableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tjänsten kunde inte nås.`)
};

export const connection_waiting_bridge = /** @type {(inputs: Connection_Waiting_BridgeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Väntar på Zigbee2MQTT`)
};

export const connection_waiting_retry = /** @type {(inputs: Connection_Waiting_RetryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Väntar på nytt försök`)
};

export const contact_name = /** @type {(inputs: Contact_NameInputs) => LocalizedString} */ (i) => {
	if (i?.role === "door") return /** @type {LocalizedString} */ (`Dörr`);
	if (i?.role === "window") return /** @type {LocalizedString} */ (`Fönster`);
	return /** @type {LocalizedString} */ (`Kontakt`)
	
};

export const contact_summary_multiple = /** @type {(inputs: Contact_Summary_MultipleInputs) => LocalizedString} */ (i) => {const openPlural = registry.plural("sv", i?.open, {});
	const openPluralExact = i?.open;
	const unknownPlural = registry.plural("sv", i?.unknown, {});
	const unknownPluralExact = i?.unknown;
	if (i?.role === "door" && openPluralExact === "0" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`Inga öppna dörrar`);
	if (i?.role === "door" && openPlural === "one" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} dörr öppen`);
	if (i?.role === "door" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} dörrar öppna`);
	if (i?.role === "window" && openPluralExact === "0" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`Inga öppna fönster`);
	if (i?.role === "window" && openPlural === "one" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} fönster öppet`);
	if (i?.role === "window" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} fönster öppna`);
	if (openPluralExact === "0" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`Inga öppna kontakter`);
	if (openPlural === "one" && unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} kontakt öppen`);
	if (unknownPluralExact === "0") return /** @type {LocalizedString} */ (`${i?.open} kontakter öppna`);
	if (i?.role === "door" && openPluralExact === "0") return /** @type {LocalizedString} */ (`Inga öppna dörrar, okänd status: ${i?.unknown}`);
	if (i?.role === "door" && openPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} dörr öppen, okänd status: ${i?.unknown}`);
	if (i?.role === "door") return /** @type {LocalizedString} */ (`${i?.open} dörrar öppna, okänd status: ${i?.unknown}`);
	if (i?.role === "window" && openPluralExact === "0") return /** @type {LocalizedString} */ (`Inga öppna fönster, okänd status: ${i?.unknown}`);
	if (i?.role === "window" && openPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} fönster öppet, okänd status: ${i?.unknown}`);
	if (i?.role === "window") return /** @type {LocalizedString} */ (`${i?.open} fönster öppna, okänd status: ${i?.unknown}`);
	if (openPluralExact === "0") return /** @type {LocalizedString} */ (`Inga öppna kontakter, okänd status: ${i?.unknown}`);
	if (openPlural === "one") return /** @type {LocalizedString} */ (`${i?.open} kontakt öppen, okänd status: ${i?.unknown}`);
	return /** @type {LocalizedString} */ (`${i?.open} kontakter öppna, okänd status: ${i?.unknown}`)
	
};

export const contact_summary_single = /** @type {(inputs: Contact_Summary_SingleInputs) => LocalizedString} */ (i) => {
	if (i?.role === "door" && i?.state === "open") return /** @type {LocalizedString} */ (`Dörr öppen`);
	if (i?.role === "door" && i?.state === "closed") return /** @type {LocalizedString} */ (`Dörr stängd`);
	if (i?.role === "door") return /** @type {LocalizedString} */ (`Dörrstatus okänd`);
	if (i?.role === "window" && i?.state === "open") return /** @type {LocalizedString} */ (`Fönster öppet`);
	if (i?.role === "window" && i?.state === "closed") return /** @type {LocalizedString} */ (`Fönster stängt`);
	if (i?.role === "window") return /** @type {LocalizedString} */ (`Fönsterstatus okänd`);
	if (i?.state === "open") return /** @type {LocalizedString} */ (`Kontakt öppen`);
	if (i?.state === "closed") return /** @type {LocalizedString} */ (`Kontakt stängd`);
	return /** @type {LocalizedString} */ (`Kontaktstatus okänd`)
	
};

export const dashboard_apartment = /** @type {(inputs: Dashboard_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägenhet`)
};

export const dashboard_no_integrations = /** @type {(inputs: Dashboard_No_IntegrationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga integrationer ännu.`)
};

export const dashboard_no_integrations_help = /** @type {(inputs: Dashboard_No_Integrations_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslut en integration för att upptäcka enheter och börja konfigurera ditt hem.`)
};

export const dashboard_no_rooms = /** @type {(inputs: Dashboard_No_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga rum har konfigurerats ännu.`)
};

export const dashboard_no_rooms_help = /** @type {(inputs: Dashboard_No_Rooms_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa rum och tilldela enheter för att bygga din instrumentpanel.`)
};

export const dashboard_rooms = /** @type {(inputs: Dashboard_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const dashboard_setup_integration = /** @type {(inputs: Dashboard_Setup_IntegrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Konfigurera din första integration`)
};

export const data_viewer_add = /** @type {(inputs: Data_Viewer_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till`)
};

export const data_viewer_add_source = /** @type {(inputs: Data_Viewer_Add_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till källa`)
};

export const data_viewer_add_source_description = /** @type {(inputs: Data_Viewer_Add_Source_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj enheter, rum, grupper eller lägenheten att rita.`)
};

export const data_viewer_apartment = /** @type {(inputs: Data_Viewer_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägenhet`)
};

export const data_viewer_apartment_all = /** @type {(inputs: Data_Viewer_Apartment_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägenhet (alla enheter)`)
};

export const data_viewer_devices_buttons = /** @type {(inputs: Data_Viewer_Devices_ButtonsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Knappar`)
};

export const data_viewer_devices_lights = /** @type {(inputs: Data_Viewer_Devices_LightsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljus`)
};

export const data_viewer_devices_other = /** @type {(inputs: Data_Viewer_Devices_OtherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Andra enheter`)
};

export const data_viewer_devices_plugs = /** @type {(inputs: Data_Viewer_Devices_PlugsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pluggar`)
};

export const data_viewer_devices_sensors = /** @type {(inputs: Data_Viewer_Devices_SensorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sensorer`)
};

export const data_viewer_devices_speakers = /** @type {(inputs: Data_Viewer_Devices_SpeakersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högtalare`)
};

export const data_viewer_empty = /** @type {(inputs: Data_Viewer_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till en källa för att komma igång.`)
};

export const data_viewer_groups = /** @type {(inputs: Data_Viewer_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grupper`)
};

export const data_viewer_no_samples = /** @type {(inputs: Data_Viewer_No_SamplesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga prover registreras.`)
};

export const data_viewer_remove_source = /** @type {(inputs: Data_Viewer_Remove_SourceInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort ${i?.name}`)
};

export const data_viewer_rooms = /** @type {(inputs: Data_Viewer_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const data_viewer_sources = /** @type {(inputs: Data_Viewer_SourcesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källor`)
};

export const data_viewer_title = /** @type {(inputs: Data_Viewer_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Datavisare`)
};

export const device_adjust_climate_named = /** @type {(inputs: Device_Adjust_Climate_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Justera ${i?.name} klimat`)
};

export const device_adjust_named = /** @type {(inputs: Device_Adjust_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Justera ${i?.name}`)
};

export const device_apply = /** @type {(inputs: Device_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillämpa`)
};

export const device_back_to_devices = /** @type {(inputs: Device_Back_To_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillbaka till enheter`)
};

export const device_brightness = /** @type {(inputs: Device_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljusstyrka`)
};

export const device_charging = /** @type {(inputs: Device_ChargingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar`)
};

export const device_color = /** @type {(inputs: Device_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const device_command_failed = /** @type {(inputs: Device_Command_FailedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Kunde inte köra ${i?.name}`)
};

export const device_command_sent = /** @type {(inputs: Device_Command_SentInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} skickat`)
};

export const device_config_about = /** @type {(inputs: Device_Config_AboutInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Om ${i?.name}`)
};

export const device_config_add_one = /** @type {(inputs: Device_Config_Add_OneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till minst en inställning.`)
};

export const device_config_add_setting = /** @type {(inputs: Device_Config_Add_SettingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till inställning`)
};

export const device_config_remove = /** @type {(inputs: Device_Config_RemoveInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort ${i?.name}`)
};

export const device_config_section_climate = /** @type {(inputs: Device_Config_Section_ClimateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Temperatur och luftfuktighet`)
};

export const device_config_section_indicator = /** @type {(inputs: Device_Config_Section_IndicatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indikator`)
};

export const device_config_section_light = /** @type {(inputs: Device_Config_Section_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljus`)
};

export const device_config_section_other = /** @type {(inputs: Device_Config_Section_OtherInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övrigt`)
};

export const device_config_section_presence = /** @type {(inputs: Device_Config_Section_PresenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Närvaro och rörelse`)
};

export const device_configuration_failed = /** @type {(inputs: Device_Configuration_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att tillämpa enhetsinställningarna.`)
};

export const device_configuration_timeout = /** @type {(inputs: Device_Configuration_TimeoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten bekräftade inte sina inställningar. Du kan försöka använda dem igen.`)
};

export const device_control = /** @type {(inputs: Device_ControlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontroll`)
};

export const device_controls_disabled = /** @type {(inputs: Device_Controls_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten kan inte styras när den är inaktiverad.`)
};

export const device_controls_enable_help = /** @type {(inputs: Device_Controls_Enable_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera den ovan för att styra den igen.`)
};

export const device_copy_id = /** @type {(inputs: Device_Copy_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera enhets-ID`)
};

export const device_detached = /** @type {(inputs: Device_DetachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslut integrationen igen för att aktivera enheten.`)
};

export const device_diagnostics = /** @type {(inputs: Device_DiagnosticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Diagnostik`)
};

export const device_fan = /** @type {(inputs: Device_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fläkt`)
};

export const device_flags_all = /** @type {(inputs: Device_Flags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla`)
};

export const device_flags_none = /** @type {(inputs: Device_Flags_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga`)
};

export const device_flags_summary = /** @type {(inputs: Device_Flags_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} av ${i?.total} på`)
};

export const device_fully_charged = /** @type {(inputs: Device_Fully_ChargedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fulladdad`)
};

export const device_generic = /** @type {(inputs: Device_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const device_history = /** @type {(inputs: Device_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Historik`)
};

export const device_id = /** @type {(inputs: Device_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhets-ID`)
};

export const device_image_alt = /** @type {(inputs: Device_Image_AltInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} enhet`)
};

export const device_info = /** @type {(inputs: Device_InfoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetsinformation`)
};

export const device_last_reading = /** @type {(inputs: Device_Last_ReadingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senaste värde · ${i?.time}`)
};

export const device_memberships_empty = /** @type {(inputs: Device_Memberships_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte i något rum eller grupp ännu.`)
};

export const device_memberships_search = /** @type {(inputs: Device_Memberships_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök rum och grupper…`)
};

export const device_mode = /** @type {(inputs: Device_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läge`)
};

export const device_name = /** @type {(inputs: Device_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetens namn`)
};

export const device_no_outages = /** @type {(inputs: Device_No_OutagesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga registrerade avbrott`)
};

export const device_no_state = /** @type {(inputs: Device_No_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen tillståndsinformation tillgänglig för den här enheten.`)
};

export const device_not_found = /** @type {(inputs: Device_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten hittades inte`)
};

export const device_not_found_help = /** @type {(inputs: Device_Not_Found_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheten du letar efter finns inte eller har tagits bort.`)
};

export const device_outage_ongoing = /** @type {(inputs: Device_Outage_OngoingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fortfarande offline`)
};

export const device_power = /** @type {(inputs: Device_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På/av`)
};

export const device_recent_outages = /** @type {(inputs: Device_Recent_OutagesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste avbrott`)
};

export const device_roles = /** @type {(inputs: Device_RolesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Roller`)
};

export const device_roles_appliance = /** @type {(inputs: Device_Roles_ApplianceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Apparat`)
};

export const device_roles_contact = /** @type {(inputs: Device_Roles_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontakt`)
};

export const device_roles_controls = /** @type {(inputs: Device_Roles_ControlsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Styr`)
};

export const device_roles_general_contact = /** @type {(inputs: Device_Roles_General_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Allmän kontakt`)
};

export const device_roles_used_in_map = /** @type {(inputs: Device_Roles_Used_In_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Används i kartan`)
};

export const device_save_failed = /** @type {(inputs: Device_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara enheten.`)
};

export const device_select_fan = /** @type {(inputs: Device_Select_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj fläkt`)
};

export const device_select_mode = /** @type {(inputs: Device_Select_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj läge`)
};

export const device_select_speed = /** @type {(inputs: Device_Select_SpeedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj hastighet`)
};

export const device_select_swing = /** @type {(inputs: Device_Select_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj gunga`)
};

export const device_settings = /** @type {(inputs: Device_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inställningar`)
};

export const device_status = /** @type {(inputs: Device_StatusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Status`)
};

export const device_swing = /** @type {(inputs: Device_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Svänga`)
};

export const device_target = /** @type {(inputs: Device_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mål`)
};

export const device_target_temperature = /** @type {(inputs: Device_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Måltemperatur`)
};

export const device_temperature_lower = /** @type {(inputs: Device_Temperature_LowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägre temperatur`)
};

export const device_temperature_raise = /** @type {(inputs: Device_Temperature_RaiseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Höj temperaturen`)
};

export const device_toggle_named = /** @type {(inputs: Device_Toggle_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Växla ${i?.name}`)
};

export const device_type_button = /** @type {(inputs: Device_Type_ButtonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Knapp`)
};

export const device_type_climate = /** @type {(inputs: Device_Type_ClimateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klimat`)
};

export const device_type_hub = /** @type {(inputs: Device_Type_HubInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nav`)
};

export const device_type_light = /** @type {(inputs: Device_Type_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljus`)
};

export const device_type_plug = /** @type {(inputs: Device_Type_PlugInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plugg`)
};

export const device_type_sensor = /** @type {(inputs: Device_Type_SensorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sensor`)
};

export const device_type_speaker = /** @type {(inputs: Device_Type_SpeakerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högtalare`)
};

export const device_type_switch = /** @type {(inputs: Device_Type_SwitchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Växla`)
};

export const device_type_unknown = /** @type {(inputs: Device_Type_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Okänd`)
};

export const device_update = /** @type {(inputs: Device_UpdateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppdatera`)
};

export const device_white = /** @type {(inputs: Device_WhiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vitt`)
};

export const devices_actions = /** @type {(inputs: Devices_ActionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetsåtgärder`)
};

export const devices_add_to_action = /** @type {(inputs: Devices_Add_To_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i rum eller grupp`)
};

export const devices_add_to_description = /** @type {(inputs: Devices_Add_To_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett eller flera rum och grupper för den här enheten.`)
};

export const devices_add_to_generic = /** @type {(inputs: Devices_Add_To_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i rum eller grupper`)
};

export const devices_add_to_title = /** @type {(inputs: Devices_Add_To_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till ${i?.name} i rum eller grupper`)
};

export const devices_brightness_named = /** @type {(inputs: Devices_Brightness_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} ljusstyrka`)
};

export const devices_disable = /** @type {(inputs: Devices_DisableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktivera enheten`)
};

export const devices_edit = /** @type {(inputs: Devices_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera enhet`)
};

export const devices_enable = /** @type {(inputs: Devices_EnableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera enheten`)
};

export const devices_new = /** @type {(inputs: Devices_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nya enheter`)
};

export const devices_no_match = /** @type {(inputs: Devices_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga enheter matchar dina filter.`)
};

export const devices_none = /** @type {(inputs: Devices_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga enheter`)
};

export const devices_offline = /** @type {(inputs: Devices_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

export const devices_online = /** @type {(inputs: Devices_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

export const devices_search = /** @type {(inputs: Devices_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland enheter…`)
};

export const devices_trigger_event = /** @type {(inputs: Devices_Trigger_EventInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Utlösare ${i?.name} händelse`)
};

export const dreame_connect_account = /** @type {(inputs: Dreame_Connect_AccountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange din e-postadress och ditt lösenord för Dreamehome.`)
};

export const dreame_connect_managed = /** @type {(inputs: Dreame_Connect_ManagedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange din e-postadress för Dreamehome.`)
};

export const dreame_connect_region = /** @type {(inputs: Dreame_Connect_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj samma molnserver som i appen.`)
};

export const dreame_connect_save = /** @type {(inputs: Dreame_Connect_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera och spara för att hitta dina dammsugare.`)
};

export const dreame_email = /** @type {(inputs: Dreame_EmailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`E-post i Dreamehome`)
};

export const dreame_password = /** @type {(inputs: Dreame_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenord i appen`)
};

export const dreame_read = /** @type {(inputs: Dreame_ReadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läs diagnostik`)
};

export const dreame_region = /** @type {(inputs: Dreame_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Molnserver`)
};

export const dreame_region_cn = /** @type {(inputs: Dreame_Region_CnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kina`)
};

export const dreame_region_eu = /** @type {(inputs: Dreame_Region_EuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Europa`)
};

export const dreame_region_in = /** @type {(inputs: Dreame_Region_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indien`)
};

export const dreame_region_kr = /** @type {(inputs: Dreame_Region_KrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sydkorea`)
};

export const dreame_region_ru = /** @type {(inputs: Dreame_Region_RuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ryssland`)
};

export const dreame_region_sg = /** @type {(inputs: Dreame_Region_SgInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Singapore`)
};

export const dreame_region_us = /** @type {(inputs: Dreame_Region_UsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nordamerika`)
};

export const editor_changed_elsewhere = /** @type {(inputs: Editor_Changed_ElsewhereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Objektet har ändrats på annat håll.`)
};

export const editor_reload_saved = /** @type {(inputs: Editor_Reload_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läs in sparad version`)
};

export const editor_reload_warning = /** @type {(inputs: Editor_Reload_WarningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om du läser in den sparade versionen förlorar du dina osparade ändringar.`)
};

export const effect_action_run = /** @type {(inputs: Effect_Action_RunInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kör`)
};

export const effect_back = /** @type {(inputs: Effect_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillbaka till effekter`)
};

export const effect_cap_brightness = /** @type {(inputs: Effect_Cap_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljusstyrka`)
};

export const effect_cap_color = /** @type {(inputs: Effect_Cap_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const effect_cap_color_temp = /** @type {(inputs: Effect_Cap_Color_TempInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färgtemperatur`)
};

export const effect_cap_on_off = /** @type {(inputs: Effect_Cap_On_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På/av`)
};

export const effect_change_icon = /** @type {(inputs: Effect_Change_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra ikon`)
};

export const effect_deleted = /** @type {(inputs: Effect_DeletedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekten raderad`)
};

export const effect_fallback = /** @type {(inputs: Effect_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt`)
};

export const effect_load_failed = /** @type {(inputs: Effect_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ladda effekten.`)
};

export const effect_name_label = /** @type {(inputs: Effect_Name_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effektnamn`)
};

export const effect_native_read_only = /** @type {(inputs: Effect_Native_Read_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetseffekter kan inte redigeras`)
};

export const effect_not_found = /** @type {(inputs: Effect_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekten hittades inte`)
};

export const effect_not_found_help = /** @type {(inputs: Effect_Not_Found_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekten du letar efter finns inte eller har tagits bort.`)
};

export const effect_running_saved = /** @type {(inputs: Effect_Running_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs med den senast sparade versionen. Spara först för att köra aktuella redigeringar.`)
};

export const effect_save_failed = /** @type {(inputs: Effect_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara effekten.`)
};

export const effect_timeline_add_clip_to = /** @type {(inputs: Effect_Timeline_Add_Clip_ToInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till klipp till ${i?.name}`)
};

export const effect_timeline_add_track = /** @type {(inputs: Effect_Timeline_Add_TrackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till spår`)
};

export const effect_timeline_add_track_first = /** @type {(inputs: Effect_Timeline_Add_Track_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till ett spår innan du klistrar in`)
};

export const effect_timeline_aria = /** @type {(inputs: Effect_Timeline_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt tidslinje`)
};

export const effect_timeline_brightness_summary = /** @type {(inputs: Effect_Timeline_Brightness_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ljusstyrka ${i?.value}`)
};

export const effect_timeline_brightness_value = /** @type {(inputs: Effect_Timeline_Brightness_ValueInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ljusstyrka (${i?.value})`)
};

export const effect_timeline_clip_count = /** @type {(inputs: Effect_Timeline_Clip_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} klipp`);
	return /** @type {LocalizedString} */ (`${i?.count} klipp`)
	
};

export const effect_timeline_copy_clip = /** @type {(inputs: Effect_Timeline_Copy_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera klippet`)
};

export const effect_timeline_drag_loop_end = /** @type {(inputs: Effect_Timeline_Drag_Loop_EndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dra för att ställa in loopslut`)
};

export const effect_timeline_duration = /** @type {(inputs: Effect_Timeline_DurationInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Längd ${i?.duration}`)
};

export const effect_timeline_edit_clip = /** @type {(inputs: Effect_Timeline_Edit_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera klipp`)
};

export const effect_timeline_empty = /** @type {(inputs: Effect_Timeline_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga spår än. Lägg till ett spår för att börja.`)
};

export const effect_timeline_end_gap = /** @type {(inputs: Effect_Timeline_End_GapInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Slut ${i?.end} (mellanrum ${i?.gap})`)
};

export const effect_timeline_fit = /** @type {(inputs: Effect_Timeline_FitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Passar till viewport`)
};

export const effect_timeline_loop = /** @type {(inputs: Effect_Timeline_LoopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loop`)
};

export const effect_timeline_loop_effect = /** @type {(inputs: Effect_Timeline_Loop_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loopa effekten`)
};

export const effect_timeline_mireds = /** @type {(inputs: Effect_Timeline_MiredsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mireds: ${i?.value}`)
};

export const effect_timeline_native = /** @type {(inputs: Effect_Timeline_NativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zigbee effekt`)
};

export const effect_timeline_native_fallback = /** @type {(inputs: Effect_Timeline_Native_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`(Zigbee effekt)`)
};

export const effect_timeline_no_native = /** @type {(inputs: Effect_Timeline_No_NativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga Enhetseffekter tillgängliga`)
};

export const effect_timeline_no_space_new = /** @type {(inputs: Effect_Timeline_No_Space_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget ledigt utrymme på det här spåret för det nya klippet`)
};

export const effect_timeline_no_space_paste = /** @type {(inputs: Effect_Timeline_No_Space_PasteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget ledigt utrymme på det här spåret för det inklistrade klippet`)
};

export const effect_timeline_on_off = /** @type {(inputs: Effect_Timeline_On_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På/av`)
};

export const effect_timeline_paste_clip = /** @type {(inputs: Effect_Timeline_Paste_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in klippet`)
};

export const effect_timeline_random_transition = /** @type {(inputs: Effect_Timeline_Random_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slumpmässig övergång`)
};

export const effect_timeline_remove_clip = /** @type {(inputs: Effect_Timeline_Remove_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort klämman`)
};

export const effect_timeline_remove_track = /** @type {(inputs: Effect_Timeline_Remove_TrackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort spåret`)
};

export const effect_timeline_required = /** @type {(inputs: Effect_Timeline_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Krav:`)
};

export const effect_timeline_resize_clip = /** @type {(inputs: Effect_Timeline_Resize_ClipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra storlek på klippet`)
};

export const effect_timeline_start_ms = /** @type {(inputs: Effect_Timeline_Start_MsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Start (ms)`)
};

export const effect_timeline_start_ms_aria = /** @type {(inputs: Effect_Timeline_Start_Ms_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Börja på millisekunder`)
};

export const effect_timeline_state = /** @type {(inputs: Effect_Timeline_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd`)
};

export const effect_timeline_title = /** @type {(inputs: Effect_Timeline_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidslinje`)
};

export const effect_timeline_track = /** @type {(inputs: Effect_Timeline_TrackInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spår ${i?.number}`)
};

export const effect_timeline_track_count = /** @type {(inputs: Effect_Timeline_Track_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} spår`);
	return /** @type {LocalizedString} */ (`${i?.count} spår`)
	
};

export const effect_timeline_tracks = /** @type {(inputs: Effect_Timeline_TracksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spår`)
};

export const effect_timeline_transition = /** @type {(inputs: Effect_Timeline_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång (ms)`)
};

export const effect_timeline_transition_aria = /** @type {(inputs: Effect_Timeline_Transition_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång i millisekunder`)
};

export const effect_timeline_transition_max = /** @type {(inputs: Effect_Timeline_Transition_MaxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång max (ms)`)
};

export const effect_timeline_transition_max_aria = /** @type {(inputs: Effect_Timeline_Transition_Max_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergångsmaximum i millisekunder`)
};

export const effect_timeline_transition_min = /** @type {(inputs: Effect_Timeline_Transition_MinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång min (ms)`)
};

export const effect_timeline_transition_min_aria = /** @type {(inputs: Effect_Timeline_Transition_Min_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Minsta övergång i millisekunder`)
};

export const effect_timeline_zoom_in = /** @type {(inputs: Effect_Timeline_Zoom_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zooma in`)
};

export const effect_timeline_zoom_out = /** @type {(inputs: Effect_Timeline_Zoom_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zooma ut`)
};

export const effect_validation_clip_start_negative = /** @type {(inputs: Effect_Validation_Clip_Start_NegativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klippstart måste vara noll eller positiv`)
};

export const effect_validation_config_invalid = /** @type {(inputs: Effect_Validation_Config_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klippkonfigurationen är ogiltig`)
};

export const effect_validation_duration_negative = /** @type {(inputs: Effect_Validation_Duration_NegativeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Längden måste vara noll eller positiv`)
};

export const effect_validation_loop_duration_positive = /** @type {(inputs: Effect_Validation_Loop_Duration_PositiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En upprepad effekt behöver en längd över noll.`)
};

export const effect_validation_name_required = /** @type {(inputs: Effect_Validation_Name_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett namn`)
};

export const effect_validation_overlap = /** @type {(inputs: Effect_Validation_OverlapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klipp på ett spår kan inte överlappa varandra`)
};

export const effect_validation_past_loop = /** @type {(inputs: Effect_Validation_Past_LoopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klippet sträcker sig förbi loopens slut`)
};

export const effect_validation_transition_invalid = /** @type {(inputs: Effect_Validation_Transition_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klippövergångsgränserna är ogiltiga`)
};

export const effects_column_created_by = /** @type {(inputs: Effects_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapad av`)
};

export const effects_column_details = /** @type {(inputs: Effects_Column_DetailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detaljer`)
};

export const effects_column_name = /** @type {(inputs: Effects_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const effects_column_required = /** @type {(inputs: Effects_Column_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Krav`)
};

export const effects_column_source = /** @type {(inputs: Effects_Column_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källa`)
};

export const effects_create = /** @type {(inputs: Effects_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa effekt`)
};

export const effects_create_first = /** @type {(inputs: Effects_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa din första effekt`)
};

export const effects_create_more = /** @type {(inputs: Effects_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa fler`)
};

export const effects_create_short = /** @type {(inputs: Effects_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

export const effects_creating = /** @type {(inputs: Effects_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapande…`)
};

export const effects_delete_description = /** @type {(inputs: Effects_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}"? Det går inte att ångra. Scener och automatiseringar som refererar till denna effekt måste uppdateras.`)
};

export const effects_delete_many_description = /** @type {(inputs: Effects_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta raderar de valda effekterna permanent. Scener och automatiseringar som refererar till dem måste uppdateras.`)
};

export const effects_delete_many_title = /** @type {(inputs: Effects_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} effekt?`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} effekter?`)
	
};

export const effects_delete_title = /** @type {(inputs: Effects_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort effekt`)
};

export const effects_edit = /** @type {(inputs: Effects_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera effekt`)
};

export const effects_empty = /** @type {(inputs: Effects_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga effekter`)
};

export const effects_error_create = /** @type {(inputs: Effects_Error_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa effekten.`)
};

export const effects_error_delete = /** @type {(inputs: Effects_Error_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort effekten.`)
};

export const effects_error_delete_many = /** @type {(inputs: Effects_Error_Delete_ManyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort effekterna.`)
};

export const effects_error_icon = /** @type {(inputs: Effects_Error_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ändra ikonen.`)
};

export const effects_error_rename = /** @type {(inputs: Effects_Error_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att byta namn på effekten.`)
};

export const effects_hive_group = /** @type {(inputs: Effects_Hive_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive-effekter`)
};

export const effects_kind = /** @type {(inputs: Effects_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const effects_loop = /** @type {(inputs: Effects_LoopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loopande`)
};

export const effects_managed_zigbee = /** @type {(inputs: Effects_Managed_ZigbeeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hanteras av enheten`)
};

export const effects_name_placeholder = /** @type {(inputs: Effects_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effektnamn`)
};

export const effects_no_confirmation = /** @type {(inputs: Effects_No_ConfirmationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt begärd, men ingen enhet bekräftade den`)
};

export const effects_no_match = /** @type {(inputs: Effects_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga effekter matchar dina filter.`)
};

export const effects_no_required_capabilities = /** @type {(inputs: Effects_No_Required_CapabilitiesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga funktioner används`)
};

export const effects_once = /** @type {(inputs: Effects_OnceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Engångseffekt`)
};

export const effects_pattern_description = /** @type {(inputs: Effects_Pattern_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blanda färger över lampor eller zoner på en ljuslist och välj hur de ska röra sig.`)
};

export const effects_picker_description = /** @type {(inputs: Effects_Picker_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en effekt att köra.`)
};

export const effects_picker_title = /** @type {(inputs: Effects_Picker_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj effekt`)
};

export const effects_run = /** @type {(inputs: Effects_RunInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kör effekt`)
};

export const effects_run_description = /** @type {(inputs: Effects_Run_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en enhet, grupp eller rum att köra den här effekten på.`)
};

export const effects_run_zigbee = /** @type {(inputs: Effects_Run_ZigbeeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kör Enhetseffekten`)
};

export const effects_search = /** @type {(inputs: Effects_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland effekter…`)
};

export const effects_select = /** @type {(inputs: Effects_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välja ${i?.name}`)
};

export const effects_select_effect = /** @type {(inputs: Effects_Select_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en effekt`)
};

export const effects_source = /** @type {(inputs: Effects_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källa`)
};

export const effects_start_failed = /** @type {(inputs: Effects_Start_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att starta effekten.`)
};

export const effects_started_partial = /** @type {(inputs: Effects_Started_PartialInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Effekten började på ${i?.confirmed} av ${i?.total} enheter`)
};

export const effects_stop_failed = /** @type {(inputs: Effects_Stop_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att stoppa effekten.`)
};

export const effects_stop_named = /** @type {(inputs: Effects_Stop_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Stoppa ${i?.name}`)
};

export const effects_summary = /** @type {(inputs: Effects_SummaryInputs) => LocalizedString} */ (i) => {const tracksPlural = registry.plural("sv", i?.tracks, {});
	const clipsPlural = registry.plural("sv", i?.clips, {});
	if (tracksPlural === "one" && clipsPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} spår · ${i?.clips} klipp`);
	if (clipsPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} spår · ${i?.clips} klipp`);
	if (tracksPlural === "one") return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} spår · ${i?.clips} klipp`);
	return /** @type {LocalizedString} */ (`${i?.mode} · ${i?.tracks} spår · ${i?.clips} klipp`)
	
};

export const effects_support_confirmed = /** @type {(inputs: Effects_Support_ConfirmedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräftad`)
};

export const effects_support_unsupported = /** @type {(inputs: Effects_Support_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stöds inte`)
};

export const effects_support_untested = /** @type {(inputs: Effects_Support_UntestedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oprövad`)
};

export const effects_supported_count = /** @type {(inputs: Effects_Supported_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} stöds`)
};

export const effects_target_unsupported = /** @type {(inputs: Effects_Target_UnsupportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekten stöds inte på det valda målet`)
};

export const effects_timeline = /** @type {(inputs: Effects_TimelineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidslinje`)
};

export const effects_timeline_description = /** @type {(inputs: Effects_Timeline_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ordna ljusändringar i en följd och välj när varje steg ska ske.`)
};

export const effects_title = /** @type {(inputs: Effects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekter`)
};

export const effects_unconfirmed_count = /** @type {(inputs: Effects_Unconfirmed_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} obekräftad`)
};

export const effects_unsupported_count = /** @type {(inputs: Effects_Unsupported_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} utan stöd`)
};

export const effects_view_all = /** @type {(inputs: Effects_View_AllInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Visa alla (${i?.count})`)
};

export const effects_zigbee_effect = /** @type {(inputs: Effects_Zigbee_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetseffekt`)
};

export const effects_zigbee_group = /** @type {(inputs: Effects_Zigbee_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetseffekter`)
};

export const entity_actions = /** @type {(inputs: Entity_ActionsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Åtgärder för ${i?.name}`)
};

export const entity_tag_rooms = /** @type {(inputs: Entity_Tag_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tagga rum`)
};

export const error_authentication_failed = /** @type {(inputs: Error_Authentication_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användarnamnet eller lösenordet är felaktigt.`)
};

export const error_bad_request = /** @type {(inputs: Error_Bad_RequestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Begäran var ogiltig.`)
};

export const error_conflict = /** @type {(inputs: Error_ConflictInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Den förändringen står i konflikt med befintliga data.`)
};

export const error_go_back = /** @type {(inputs: Error_Go_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gå tillbaka`)
};

export const error_invalid_bootstrap_token = /** @type {(inputs: Error_Invalid_Bootstrap_TokenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bootstrap-token är ogiltig.`)
};

export const error_not_found = /** @type {(inputs: Error_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det begärda föremålet hittades inte.`)
};

export const error_not_found_detail = /** @type {(inputs: Error_Not_Found_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Den sidan finns inte. Den kan ha tagits bort, eller så kan länken vara fel.`)
};

export const error_not_found_title = /** @type {(inputs: Error_Not_Found_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hittade inte`)
};

export const error_page_detail = /** @type {(inputs: Error_Page_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sidan kunde inte laddas. Försök igen eller gå tillbaka till instrumentpanelen.`)
};

export const error_page_title = /** @type {(inputs: Error_Page_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Något gick fel`)
};

export const error_password_change_required = /** @type {(inputs: Error_Password_Change_RequiredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett nytt lösenord innan du fortsätter.`)
};

export const error_rate_limited = /** @type {(inputs: Error_Rate_LimitedInputs) => LocalizedString} */ (i) => {
	const secondsPlural = registry.plural("sv", i?.seconds, {});return /** @type {LocalizedString} */ (`För många försök. Försök igen in ${i?.seconds} sekunder.`)
};

export const error_unauthenticated = /** @type {(inputs: Error_UnauthenticatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in för att fortsätta.`)
};

export const error_validation = /** @type {(inputs: Error_ValidationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontrollera de angivna värdena och försök igen.`)
};

export const field_action = /** @type {(inputs: Field_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtgärd`)
};

export const field_availability = /** @type {(inputs: Field_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillgänglighet`)
};

export const field_battery = /** @type {(inputs: Field_BatteryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Batteri`)
};

export const field_breakdown = /** @type {(inputs: Field_BreakdownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Innehåll`)
};

export const field_brightness = /** @type {(inputs: Field_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljusstyrka`)
};

export const field_color = /** @type {(inputs: Field_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const field_color_temperature = /** @type {(inputs: Field_Color_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färgtemperatur`)
};

export const field_contact = /** @type {(inputs: Field_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontakt`)
};

export const field_created_by = /** @type {(inputs: Field_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapad av`)
};

export const field_current = /** @type {(inputs: Field_CurrentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ström`)
};

export const field_device = /** @type {(inputs: Field_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const field_device_posture = /** @type {(inputs: Field_Device_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetens läge`)
};

export const field_device_uptime = /** @type {(inputs: Field_Device_UptimeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Drifttid`)
};

export const field_disabled = /** @type {(inputs: Field_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverad`)
};

export const field_effect = /** @type {(inputs: Field_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt`)
};

export const field_empty = /** @type {(inputs: Field_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tömma`)
};

export const field_enabled = /** @type {(inputs: Field_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverad`)
};

export const field_energy = /** @type {(inputs: Field_EnergyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Energi`)
};

export const field_fan_mode = /** @type {(inputs: Field_Fan_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fläktläge`)
};

export const field_humidity = /** @type {(inputs: Field_HumidityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Luftfuktighet`)
};

export const field_humidity_calibration = /** @type {(inputs: Field_Humidity_CalibrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Luftfuktighetskalibrering`)
};

export const field_hvac_mode = /** @type {(inputs: Field_Hvac_ModeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klimatläge`)
};

export const field_illuminance = /** @type {(inputs: Field_IlluminanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Belysningsstyrka`)
};

export const field_last_poll = /** @type {(inputs: Field_Last_PollInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste lyckade avläsning`)
};

export const field_last_seen = /** @type {(inputs: Field_Last_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senast sett`)
};

export const field_link_quality = /** @type {(inputs: Field_Link_QualityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Länkkvalitet`)
};

export const field_managed_by = /** @type {(inputs: Field_Managed_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hanteras av`)
};

export const field_members = /** @type {(inputs: Field_MembersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medlemmar`)
};

export const field_missed_polls = /** @type {(inputs: Field_Missed_PollsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Missade avläsningar i rad`)
};

export const field_name = /** @type {(inputs: Field_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const field_new = /** @type {(inputs: Field_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ny`)
};

export const field_occupancy = /** @type {(inputs: Field_OccupancyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rörelse`)
};

export const field_on = /** @type {(inputs: Field_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På/av`)
};

export const field_orientation = /** @type {(inputs: Field_OrientationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Orientering`)
};

export const field_power = /** @type {(inputs: Field_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt`)
};

export const field_power_on_behavior = /** @type {(inputs: Field_Power_On_BehaviorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Beteende vid strömsättning`)
};

export const field_presence = /** @type {(inputs: Field_PresenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Närvaro`)
};

export const field_pressure = /** @type {(inputs: Field_PressureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tryck`)
};

export const field_rooms_groups = /** @type {(inputs: Field_Rooms_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum & grupper`)
};

export const field_source = /** @type {(inputs: Field_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källa`)
};

export const field_state = /** @type {(inputs: Field_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd`)
};

export const field_swing = /** @type {(inputs: Field_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Svängning`)
};

export const field_target_temperature = /** @type {(inputs: Field_Target_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Måltemperatur`)
};

export const field_temperature = /** @type {(inputs: Field_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Temperatur`)
};

export const field_temperature_calibration = /** @type {(inputs: Field_Temperature_CalibrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Temperaturkalibrering`)
};

export const field_transition = /** @type {(inputs: Field_TransitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övergång`)
};

export const field_type = /** @type {(inputs: Field_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const field_voltage = /** @type {(inputs: Field_VoltageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spänning`)
};

export const field_wifi_signal = /** @type {(inputs: Field_Wifi_SignalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wi-Fi-signal`)
};

export const group_add = /** @type {(inputs: Group_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i grupp`)
};

export const group_add_description = /** @type {(inputs: Group_Add_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en eller flera enheter, grupper eller rum att lägga till i den här gruppen.`)
};

export const group_add_generic = /** @type {(inputs: Group_Add_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till medlemmar`)
};

export const group_add_named = /** @type {(inputs: Group_Add_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till medlemmar till ${i?.name}`)
};

export const group_add_search_description = /** @type {(inputs: Group_Add_Search_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök efter enheter, grupper eller rum att lägga till.`)
};

export const group_create = /** @type {(inputs: Group_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa grupp`)
};

export const group_create_description = /** @type {(inputs: Group_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ge din nya grupp ett namn. Du kan lägga till medlemmar efteråt.`)
};

export const group_create_failed = /** @type {(inputs: Group_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa gruppen.`)
};

export const group_create_first = /** @type {(inputs: Group_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa din första grupp`)
};

export const group_create_more = /** @type {(inputs: Group_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa fler`)
};

export const group_creating = /** @type {(inputs: Group_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapande…`)
};

export const group_delete = /** @type {(inputs: Group_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort grupp`)
};

export const group_delete_description = /** @type {(inputs: Group_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det går inte att ångra.`)
};

export const group_delete_failed = /** @type {(inputs: Group_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort gruppen.`)
};

export const group_delete_many_description = /** @type {(inputs: Group_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta tar permanent bort de valda grupperna och tar bort deras medlemskap. Det går inte att ångra.`)
};

export const group_delete_many_failed = /** @type {(inputs: Group_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort grupperna.`)
};

export const group_delete_many_title = /** @type {(inputs: Group_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} grupp?`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} grupper?`)
	
};

export const group_delete_named = /** @type {(inputs: Group_Delete_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}”?`)
};

export const group_edit = /** @type {(inputs: Group_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera grupp`)
};

export const group_generic = /** @type {(inputs: Group_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grupp`)
};

export const group_managed_zigbee = /** @type {(inputs: Group_Managed_ZigbeeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Drivs av Zigbee2MQTT`)
};

export const group_member_add = /** @type {(inputs: Group_Member_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till medlem`)
};

export const group_members_empty = /** @type {(inputs: Group_Members_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga medlemmar`)
};

export const group_members_none = /** @type {(inputs: Group_Members_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga medlemmar`)
};

export const group_name = /** @type {(inputs: Group_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gruppnamn`)
};

export const group_no_match = /** @type {(inputs: Group_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga grupper matchar dina filter.`)
};

export const group_none = /** @type {(inputs: Group_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga grupper`)
};

export const group_rename_failed = /** @type {(inputs: Group_Rename_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att byta namn på gruppen.`)
};

export const group_save_failed = /** @type {(inputs: Group_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara gruppen.`)
};

export const group_search = /** @type {(inputs: Group_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland grupper…`)
};

export const group_tags = /** @type {(inputs: Group_TagsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Taggar`)
};

export const group_tags_about = /** @type {(inputs: Group_Tags_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om grupptaggar`)
};

export const group_tags_help = /** @type {(inputs: Group_Tags_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Taggar avgör hur den här gruppen visas på instrumentpanelen.`)
};

export const guest_login_failed = /** @type {(inputs: Guest_Login_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det finns ingen aktiv gäst med det namnet.`)
};

export const guest_logout = /** @type {(inputs: Guest_LogoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga ut`)
};

export const guest_mode_guest = /** @type {(inputs: Guest_Mode_GuestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäst`)
};

export const guest_mode_user = /** @type {(inputs: Guest_Mode_UserInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användare`)
};

export const guest_name = /** @type {(inputs: Guest_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const guest_sign_in_title = /** @type {(inputs: Guest_Sign_In_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in som gäst`)
};

export const guest_unavailable = /** @type {(inputs: Guest_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäståtkomsten har gått ut eller tagits bort.`)
};

export const guests_add = /** @type {(inputs: Guests_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till gäst`)
};

export const guests_add_short = /** @type {(inputs: Guests_Add_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäst`)
};

export const guests_copy_sign_in_link = /** @type {(inputs: Guests_Copy_Sign_In_LinkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera inloggningslänk`)
};

export const guests_create_description = /** @type {(inputs: Guests_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäster loggar in med sitt namn och kan bara använda översikten.`)
};

export const guests_create_failed = /** @type {(inputs: Guests_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte lägga till gästen.`)
};

export const guests_custom = /** @type {(inputs: Guests_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anpassad`)
};

export const guests_custom_duration = /** @type {(inputs: Guests_Custom_DurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidslängd`)
};

export const guests_days = /** @type {(inputs: Guests_DaysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dagar`)
};

export const guests_delete_description = /** @type {(inputs: Guests_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort gäståtkomsten för ${i?.name} direkt?`)
};

export const guests_delete_failed = /** @type {(inputs: Guests_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte ta bort gästen.`)
};

export const guests_delete_title = /** @type {(inputs: Guests_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort gäst`)
};

export const guests_deleted = /** @type {(inputs: Guests_DeletedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Gästen ${i?.name} har tagits bort`)
};

export const guests_duration = /** @type {(inputs: Guests_DurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtkomsttid`)
};

export const guests_expires = /** @type {(inputs: Guests_ExpiresInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Går ut ${i?.time}`)
};

export const guests_extend = /** @type {(inputs: Guests_ExtendInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förläng åtkomst`)
};

export const guests_extend_description = /** @type {(inputs: Guests_Extend_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till tid på den nuvarande sluttiden för ${i?.name}.`)
};

export const guests_extend_failed = /** @type {(inputs: Guests_Extend_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte förlänga gäståtkomsten.`)
};

export const guests_extend_maximum = /** @type {(inputs: Guests_Extend_MaximumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sluttiden kan inte vara senare än 7 dagar efter att gästen skapades.`)
};

export const guests_extended = /** @type {(inputs: Guests_ExtendedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Åtkomsten för ${i?.name} har förlängts`)
};

export const guests_four_hours = /** @type {(inputs: Guests_Four_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`4 timmar`)
};

export const guests_hours = /** @type {(inputs: Guests_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Timmar`)
};

export const guests_one_day = /** @type {(inputs: Guests_One_DayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1 dag`)
};

export const guests_one_hour = /** @type {(inputs: Guests_One_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1 timme`)
};

export const guests_sign_in_link_copy_failed = /** @type {(inputs: Guests_Sign_In_Link_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att kopiera inloggningslänken.`)
};

export const guests_type = /** @type {(inputs: Guests_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäst`)
};

export const history_all_hidden = /** @type {(inputs: History_All_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla serier är dolda. Aktivera minst en nedan.`)
};

export const history_dismiss_reading = /** @type {(inputs: History_Dismiss_ReadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avvisa läsning`)
};

export const history_end = /** @type {(inputs: History_EndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slut på historiken`)
};

export const history_last_hours = /** @type {(inputs: History_Last_HoursInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Sista ${i?.count} timmar`)
};

export const history_load_failed = /** @type {(inputs: History_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ladda historiken.`)
};

export const history_loading_more = /** @type {(inputs: History_Loading_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läser in fler…`)
};

export const history_no_samples = /** @type {(inputs: History_No_SamplesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga prover i det valda intervallet.`)
};

export const history_resolution = /** @type {(inputs: History_ResolutionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Upplösning`)
};

export const history_resolution_auto = /** @type {(inputs: History_Resolution_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auto`)
};

export const history_resolution_days = /** @type {(inputs: History_Resolution_DaysInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} dag`);
	return /** @type {LocalizedString} */ (`${i?.count} dagar`)
	
};

export const history_resolution_hours = /** @type {(inputs: History_Resolution_HoursInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} timme`);
	return /** @type {LocalizedString} */ (`${i?.count} timmar`)
	
};

export const history_resolution_minutes = /** @type {(inputs: History_Resolution_MinutesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} minut`);
	return /** @type {LocalizedString} */ (`${i?.count} minuter`)
	
};

export const history_unknown_before_first = /** @type {(inputs: History_Unknown_Before_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Okänd före det första registrerade tillståndet`)
};

export const history_view_more = /** @type {(inputs: History_View_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Se mer`)
};

export const icon_change = /** @type {(inputs: Icon_ChangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra ikon`)
};

export const icon_change_failed = /** @type {(inputs: Icon_Change_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ändra ikonen.`)
};

export const icon_clear = /** @type {(inputs: Icon_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa ikon`)
};

export const icon_none = /** @type {(inputs: Icon_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga ikoner hittades.`)
};

export const icon_search = /** @type {(inputs: Icon_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland ikoner…`)
};

export const integration_how_to_connect = /** @type {(inputs: Integration_How_To_ConnectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Så ansluter du`)
};

export const integration_managed_credential = /** @type {(inputs: Integration_Managed_CredentialInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anges via miljövariabel`)
};

export const integration_sync_devices = /** @type {(inputs: Integration_Sync_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Synkronisera enheter`)
};

export const integrations_add = /** @type {(inputs: Integrations_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till integration`)
};

export const integrations_add_description = /** @type {(inputs: Integrations_Add_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en integration att konfigurera.`)
};

export const integrations_add_short = /** @type {(inputs: Integrations_Add_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till`)
};

export const integrations_configure = /** @type {(inputs: Integrations_ConfigureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Konfigurera`)
};

export const integrations_delete = /** @type {(inputs: Integrations_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort integration`)
};

export const integrations_delete_claude = /** @type {(inputs: Integrations_Delete_ClaudeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Assistenten döljs när du tar bort Claude.`)
};

export const integrations_delete_dreame = /** @type {(inputs: Integrations_Delete_DreameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive slutar synka Dreame-dammsugare och kartor.`)
};

export const integrations_delete_failed = /** @type {(inputs: Integrations_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort integrationen.`)
};

export const integrations_delete_generic = /** @type {(inputs: Integrations_Delete_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive kopplas från integrationen.`)
};

export const integrations_delete_keep_devices = /** @type {(inputs: Integrations_Delete_Keep_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive inaktiverar enheterna och sparar deras historik.`)
};

export const integrations_delete_lifx = /** @type {(inputs: Integrations_Delete_LifxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Du kan inte längre styra dina LIFX-lampor i Hive.`)
};

export const integrations_delete_remove_devices = /** @type {(inputs: Integrations_Delete_Remove_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive tar även bort enheternas inställningar och historik.`)
};

export const integrations_delete_title = /** @type {(inputs: Integrations_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort integration`)
};

export const integrations_delete_tuya = /** @type {(inputs: Integrations_Delete_TuyaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive förlorar åtkomsten till dina Tuya-enheter.`)
};

export const integrations_delete_zigbee2mqtt = /** @type {(inputs: Integrations_Delete_Zigbee2mqttInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive slutar ta emot uppdateringar från Zigbee2MQTT.`)
};

export const integrations_description_dreame = /** @type {(inputs: Integrations_Description_DreameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Robotdammsugare via Dreamehome`)
};

export const integrations_description_generic = /** @type {(inputs: Integrations_Description_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetsadapter`)
};

export const integrations_description_tuya = /** @type {(inputs: Integrations_Description_TuyaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Styr Tuya-enheter i ditt lokala nätverk.`)
};

export const integrations_description_zigbee2mqtt = /** @type {(inputs: Integrations_Description_Zigbee2mqttInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zigbee-enheter via en MQTT-brygga`)
};

export const integrations_empty = /** @type {(inputs: Integrations_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga integrationer`)
};

export const integrations_no_match = /** @type {(inputs: Integrations_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga integrationer matchar din sökning.`)
};

export const integrations_none_available = /** @type {(inputs: Integrations_None_AvailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga integrationer kvar att lägga till.`)
};

export const integrations_search = /** @type {(inputs: Integrations_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland integrationer…`)
};

export const integrations_status_connected = /** @type {(inputs: Integrations_Status_ConnectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ansluten`)
};

export const integrations_status_disabled = /** @type {(inputs: Integrations_Status_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverad`)
};

export const inventory_add = /** @type {(inputs: Inventory_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i Hive`)
};

export const inventory_caps = /** @type {(inputs: Inventory_CapsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funktioner i Hive`)
};

export const inventory_details = /** @type {(inputs: Inventory_DetailsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Detaljer för ${i?.name}`)
};

export const inventory_empty = /** @type {(inputs: Inventory_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga enheter hittades`)
};

export const inventory_in = /** @type {(inputs: Inventory_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I Hive`)
};

export const inventory_out = /** @type {(inputs: Inventory_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utanför Hive`)
};

export const inventory_refresh = /** @type {(inputs: Inventory_RefreshInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppdatera enheter`)
};

export const inventory_save_failed = /** @type {(inputs: Inventory_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara inställningarna. Försök igen.`)
};

export const inventory_sync_failed = /** @type {(inputs: Inventory_Sync_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att synkronisera enheterna. Försök igen.`)
};

export const language_english = /** @type {(inputs: Language_EnglishInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Engelska`)
};

export const language_russian = /** @type {(inputs: Language_RussianInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ryska`)
};

export const language_swedish = /** @type {(inputs: Language_SwedishInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Svenska`)
};

export const lifx_addresses = /** @type {(inputs: Lifx_AddressesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lokala IPv4-adresser, separerade med komma (valfritt)`)
};

export const lifx_connect_missing = /** @type {(inputs: Lifx_Connect_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om en lampa saknas anger du dess lokala IPv4-adress och sparar igen.`)
};

export const lifx_connect_network = /** @type {(inputs: Lifx_Connect_NetworkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslut lamporna till samma nätverk som Hive.`)
};

export const lifx_connect_save = /** @type {(inputs: Lifx_Connect_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera LIFX och spara för att hitta lamporna automatiskt.`)
};

export const lifx_description = /** @type {(inputs: Lifx_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hitta och styr LIFX-lampor i ditt lokala nätverk.`)
};

export const lifx_name = /** @type {(inputs: Lifx_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`LIFX`)
};

export const logs_live = /** @type {(inputs: Logs_LiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Live`)
};

export const logs_paused = /** @type {(inputs: Logs_PausedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pausad`)
};

export const logs_search = /** @type {(inputs: Logs_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland loggposter…`)
};

export const maintenance_battery_action = /** @type {(inputs: Maintenance_Battery_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt ut eller ladda batteriet`)
};

export const maintenance_battery_detail = /** @type {(inputs: Maintenance_Battery_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} batteriet är ${i?.value}%`)
};

export const maintenance_cleaning_detail = /** @type {(inputs: Maintenance_Cleaning_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} · ${i?.value}% kvar`)
};

export const maintenance_completion_failed = /** @type {(inputs: Maintenance_Completion_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vissa uppgifter kunde inte slutföras. Kontrollera återstående uppgifter.`)
};

export const maintenance_correct_posture = /** @type {(inputs: Maintenance_Correct_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Korrekt sensorplacering`)
};

export const maintenance_empty = /** @type {(inputs: Maintenance_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget underhåll behövs`)
};

export const maintenance_filter_device = /** @type {(inputs: Maintenance_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const maintenance_filter_device_type = /** @type {(inputs: Maintenance_Filter_Device_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetstyp`)
};

export const maintenance_filter_kind = /** @type {(inputs: Maintenance_Filter_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Underhåll`)
};

export const maintenance_filter_status = /** @type {(inputs: Maintenance_Filter_StatusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Status`)
};

export const maintenance_firmware_action = /** @type {(inputs: Maintenance_Firmware_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppgradera i Zigbee2MQTT`)
};

export const maintenance_firmware_detail = /** @type {(inputs: Maintenance_Firmware_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Firmware ${i?.version} finns för ${i?.name}`)
};

export const maintenance_free_storage = /** @type {(inputs: Maintenance_Free_StorageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gratis lagringsutrymme`)
};

export const maintenance_group_batteries = /** @type {(inputs: Maintenance_Group_BatteriesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt ut batterierna`)
};

export const maintenance_group_cleaning = /** @type {(inputs: Maintenance_Group_CleaningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dammsugarunderhåll`)
};

export const maintenance_group_posture = /** @type {(inputs: Maintenance_Group_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Korrekt sensorplacering`)
};

export const maintenance_group_system = /** @type {(inputs: Maintenance_Group_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Systemunderhåll`)
};

export const maintenance_group_updates = /** @type {(inputs: Maintenance_Group_UpdatesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppdateringar`)
};

export const maintenance_loading = /** @type {(inputs: Maintenance_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar underhåll…`)
};

export const maintenance_mark_all_done = /** @type {(inputs: Maintenance_Mark_All_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markera allt som klart`)
};

export const maintenance_mark_done = /** @type {(inputs: Maintenance_Mark_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markera klar`)
};

export const maintenance_no_match = /** @type {(inputs: Maintenance_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget underhåll matchar din sökning.`)
};

export const maintenance_open = /** @type {(inputs: Maintenance_OpenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öppna`)
};

export const maintenance_posture_action = /** @type {(inputs: Maintenance_Posture_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Korrigera sensorns placering`)
};

export const maintenance_posture_detail = /** @type {(inputs: Maintenance_Posture_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} rapporterar onormal hållning`)
};

export const maintenance_replace_battery = /** @type {(inputs: Maintenance_Replace_BatteryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt ut batteriet`)
};

export const maintenance_search = /** @type {(inputs: Maintenance_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland underhållsuppgifter…`)
};

export const maintenance_status_disabled = /** @type {(inputs: Maintenance_Status_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverad`)
};

export const maintenance_status_offline = /** @type {(inputs: Maintenance_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

export const maintenance_status_online = /** @type {(inputs: Maintenance_Status_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

export const maintenance_status_system = /** @type {(inputs: Maintenance_Status_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`System`)
};

export const maintenance_storage_detail = /** @type {(inputs: Maintenance_Storage_DetailInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.path} har ${i?.value}% gratis`)
};

export const maintenance_type_color = /** @type {(inputs: Maintenance_Type_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const maintenance_type_firmware = /** @type {(inputs: Maintenance_Type_FirmwareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Firmware`)
};

export const maintenance_type_posture = /** @type {(inputs: Maintenance_Type_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sensorläge`)
};

export const maintenance_type_storage = /** @type {(inputs: Maintenance_Type_StorageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lagring`)
};

export const maintenance_upgrade_firmware = /** @type {(inputs: Maintenance_Upgrade_FirmwareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppgradera firmware`)
};

export const maintenance_view_device = /** @type {(inputs: Maintenance_View_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa enhet`)
};

export const map_add_selection = /** @type {(inputs: Map_Add_SelectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i urvalet`)
};

export const map_add_selection_hint = /** @type {(inputs: Map_Add_Selection_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i markeringen (eller håll nere Shift)`)
};

export const map_add_selection_stop = /** @type {(inputs: Map_Add_Selection_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sluta lägga till i urvalet`)
};

export const map_attached = /** @type {(inputs: Map_AttachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bunden`)
};

export const map_blocks_light = /** @type {(inputs: Map_Blocks_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blockerar ljus`)
};

export const map_brush_custom = /** @type {(inputs: Map_Brush_CustomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett anpassat penselvärde`)
};

export const map_brush_larger = /** @type {(inputs: Map_Brush_LargerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Större borste`)
};

export const map_brush_none = /** @type {(inputs: Map_Brush_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen borste beväpnad`)
};

export const map_brush_paints = /** @type {(inputs: Map_Brush_PaintsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Penselfärger ${i?.value}`)
};

export const map_brush_smaller = /** @type {(inputs: Map_Brush_SmallerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mindre borste`)
};

export const map_brush_turns_off = /** @type {(inputs: Map_Brush_Turns_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Borsten släcker lamporna`)
};

export const map_brush_turns_on = /** @type {(inputs: Map_Brush_Turns_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Borste tänder lampor`)
};

export const map_clear_measurements_as_you_go = /** @type {(inputs: Map_Clear_Measurements_As_You_GoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa dem när du går`)
};

export const map_conflict_confirm = /** @type {(inputs: Map_Conflict_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort och placera`)
};

export const map_conflict_description = /** @type {(inputs: Map_Conflict_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} täcker dessa. De hamnar från kartan; inget annat förändras.`)
};

export const map_conflict_markers = /** @type {(inputs: Map_Conflict_MarkersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dessa markörer lämnar planen:`)
};

export const map_conflict_title = /** @type {(inputs: Map_Conflict_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redan på kartan`)
};

export const map_copy_selected_walls = /** @type {(inputs: Map_Copy_Selected_WallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera valda väggar`)
};

export const map_default_name = /** @type {(inputs: Map_Default_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hem`)
};

export const map_delete_room = /** @type {(inputs: Map_Delete_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort rum`)
};

export const map_detach_sensor = /** @type {(inputs: Map_Detach_SensorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lossa sensorn`)
};

export const map_detach_sensor_first = /** @type {(inputs: Map_Detach_Sensor_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lossa sensorn innan du byter eller tar bort denna dörr.`)
};

export const map_detached_rooms = /** @type {(inputs: Map_Detached_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fristående rum`)
};

export const map_device_count = /** @type {(inputs: Map_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} enhet`);
	return /** @type {LocalizedString} */ (`${i?.count} enheter`)
	
};

export const map_devices_placed = /** @type {(inputs: Map_Devices_PlacedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.placed} av ${i?.total} enheter placerade`)
};

export const map_discard = /** @type {(inputs: Map_DiscardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kassera`)
};

export const map_discard_description = /** @type {(inputs: Map_Discard_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dina osparade ändringar av planen kommer att gå förlorade.`)
};

export const map_discard_detached_room = /** @type {(inputs: Map_Discard_Detached_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Släng fristående rum`)
};

export const map_discard_title = /** @type {(inputs: Map_Discard_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vill du ignorera ändringar?`)
};

export const map_door_sensor_conflict = /** @type {(inputs: Map_Door_Sensor_ConflictInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dörren har redan en sensor`)
};

export const map_drag_device_group = /** @type {(inputs: Map_Drag_Device_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dra en enhet eller grupp till planen.`)
};

export const map_duplicate = /** @type {(inputs: Map_DuplicateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Duplicera`)
};

export const map_editor_label = /** @type {(inputs: Map_Editor_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Planritningsredaktör`)
};

export const map_empty = /** @type {(inputs: Map_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen plan än.`)
};

export const map_empty_help = /** @type {(inputs: Map_Empty_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj väggverktyget och klicka för att börja rita.`)
};

export const map_error_apply_scene = /** @type {(inputs: Map_Error_Apply_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte tillämpa scenen.`)
};

export const map_error_display_color = /** @type {(inputs: Map_Error_Display_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara skärmfärgen.`)
};

export const map_error_save = /** @type {(inputs: Map_Error_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara planen.`)
};

export const map_error_stop_scene = /** @type {(inputs: Map_Error_Stop_SceneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte stoppa scenen.`)
};

export const map_flip_hinge = /** @type {(inputs: Map_Flip_HingeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vänd gångjärn`)
};

export const map_flip_swing = /** @type {(inputs: Map_Flip_SwingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vänd svängsidan`)
};

export const map_frame_plan = /** @type {(inputs: Map_Frame_PlanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rama in hela planen`)
};

export const map_furniture = /** @type {(inputs: Map_FurnitureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Möbler`)
};

export const map_furniture_armchair = /** @type {(inputs: Map_Furniture_ArmchairInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fåtölj`)
};

export const map_furniture_bathtub = /** @type {(inputs: Map_Furniture_BathtubInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Badkar`)
};

export const map_furniture_bed_double = /** @type {(inputs: Map_Furniture_Bed_DoubleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dubbelsäng`)
};

export const map_furniture_bed_medium = /** @type {(inputs: Map_Furniture_Bed_MediumInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Liten dubbelsäng`)
};

export const map_furniture_bed_single = /** @type {(inputs: Map_Furniture_Bed_SingleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enkelsäng`)
};

export const map_furniture_box = /** @type {(inputs: Map_Furniture_BoxInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låda`)
};

export const map_furniture_description = /** @type {(inputs: Map_Furniture_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dra en bit till planen. Den når sin verkliga storlek.`)
};

export const map_furniture_ellipse = /** @type {(inputs: Map_Furniture_EllipseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ellips`)
};

export const map_furniture_group_beds = /** @type {(inputs: Map_Furniture_Group_BedsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sängar`)
};

export const map_furniture_group_fixtures = /** @type {(inputs: Map_Furniture_Group_FixturesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fixturer`)
};

export const map_furniture_group_shapes = /** @type {(inputs: Map_Furniture_Group_ShapesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Former`)
};

export const map_furniture_group_sofas = /** @type {(inputs: Map_Furniture_Group_SofasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Soffor`)
};

export const map_furniture_sink = /** @type {(inputs: Map_Furniture_SinkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sjunka`)
};

export const map_furniture_sofa = /** @type {(inputs: Map_Furniture_SofaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Soffa`)
};

export const map_furniture_sofa_center = /** @type {(inputs: Map_Furniture_Sofa_CenterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Soffcenter`)
};

export const map_furniture_sofa_corner = /** @type {(inputs: Map_Furniture_Sofa_CornerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Soffhörna`)
};

export const map_furniture_sofa_side = /** @type {(inputs: Map_Furniture_Sofa_SideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Soffsidan`)
};

export const map_furniture_toilet = /** @type {(inputs: Map_Furniture_ToiletInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Toalett`)
};

export const map_go_to_device = /** @type {(inputs: Map_Go_To_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gå till enheten`)
};

export const map_go_to_group = /** @type {(inputs: Map_Go_To_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gå till gruppen`)
};

export const map_hide_cleaning_trails = /** @type {(inputs: Map_Hide_Cleaning_TrailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dölj städspår`)
};

export const map_hide_neighbour_links = /** @type {(inputs: Map_Hide_Neighbour_LinksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dölj grannlänkar`)
};

export const map_hide_provider_mesh = /** @type {(inputs: Map_Hide_Provider_MeshInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Dölja ${i?.provider} maska`)
};

export const map_inside_piece = /** @type {(inputs: Map_Inside_PieceInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} sitter inuti denna bit`)
};

export const map_keep_corners_square = /** @type {(inputs: Map_Keep_Corners_SquareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Håll hörnen fyrkantiga`)
};

export const map_keep_measurements = /** @type {(inputs: Map_Keep_MeasurementsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Håll måtten på planen`)
};

export const map_lets_light_through = /** @type {(inputs: Map_Lets_Light_ThroughInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Släpper igenom ljus`)
};

export const map_link_room = /** @type {(inputs: Map_Link_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Länka ett Hive-rum`)
};

export const map_link_room_description = /** @type {(inputs: Map_Link_Room_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dra ett rum till planen eller välj det för att stämpla ett länkat rum.`)
};

export const map_link_room_short = /** @type {(inputs: Map_Link_Room_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Länkrum`)
};

export const map_linked = /** @type {(inputs: Map_LinkedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Länkad`)
};

export const map_lock_room = /** @type {(inputs: Map_Lock_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låsrum`)
};

export const map_mesh_scanned = /** @type {(inputs: Map_Mesh_ScannedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mesh skannat ${i?.time}`)
};

export const map_move_corners_freely = /** @type {(inputs: Map_Move_Corners_FreelyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flytta hörn fritt`)
};

export const map_named_and_more = /** @type {(inputs: Map_Named_And_MoreInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} och ${i?.count} till`)
};

export const map_no_devices_room = /** @type {(inputs: Map_No_Devices_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga enheter i det här rummet.`)
};

export const map_nothing_copied = /** @type {(inputs: Map_Nothing_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget kopierat än`)
};

export const map_open_device = /** @type {(inputs: Map_Open_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öppna enheten`)
};

export const map_paint_brush = /** @type {(inputs: Map_Paint_BrushInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pensel`)
};

export const map_paint_color = /** @type {(inputs: Map_Paint_ColorInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Måla färg ${i?.value}`)
};

export const map_paint_lights_off = /** @type {(inputs: Map_Paint_Lights_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Målarljus släckt`)
};

export const map_paint_lights_on = /** @type {(inputs: Map_Paint_Lights_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Målarljus tända`)
};

export const map_paint_temperature = /** @type {(inputs: Map_Paint_TemperatureInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Måla vit temperatur ${i?.value} mireds`)
};

export const map_paste_copied_walls = /** @type {(inputs: Map_Paste_Copied_WallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in kopierade väggar`)
};

export const map_placed = /** @type {(inputs: Map_PlacedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Placerad`)
};

export const map_redo = /** @type {(inputs: Map_RedoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Göra om`)
};

export const map_remove_attach = /** @type {(inputs: Map_Remove_AttachInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort och fäst`)
};

export const map_remove_from_map = /** @type {(inputs: Map_Remove_From_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort från kartan`)
};

export const map_remove_from_plan = /** @type {(inputs: Map_Remove_From_PlanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort från planen`)
};

export const map_remove_opening = /** @type {(inputs: Map_Remove_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort öppningen`)
};

export const map_rename = /** @type {(inputs: Map_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Döpa om`)
};

export const map_replace_attach = /** @type {(inputs: Map_Replace_AttachInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt ut och fäst`)
};

export const map_room_fallback = /** @type {(inputs: Map_Room_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const map_room_label_placeholder = /** @type {(inputs: Map_Room_Label_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rumsetikett`)
};

export const map_rooms = /** @type {(inputs: Map_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const map_select_walls_to_copy = /** @type {(inputs: Map_Select_Walls_To_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj väggar att kopiera`)
};

export const map_sensor_conflict_description = /** @type {(inputs: Map_Sensor_Conflict_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Att fästa denna sensor tar bort den motstridiga kartrepresentationen.`)
};

export const map_set_display_color = /** @type {(inputs: Map_Set_Display_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ställ in displayfärg`)
};

export const map_show_cleaning_trails = /** @type {(inputs: Map_Show_Cleaning_TrailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa städspår`)
};

export const map_show_neighbour_links = /** @type {(inputs: Map_Show_Neighbour_LinksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa grannlänkar`)
};

export const map_show_provider_mesh = /** @type {(inputs: Map_Show_Provider_MeshInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Visa ${i?.provider} maska`)
};

export const map_snap_label = /** @type {(inputs: Map_Snap_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fäst mot gallret och väggarna`)
};

export const map_snap_off = /** @type {(inputs: Map_Snap_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stäng av snapping (eller håll ned Alt)`)
};

export const map_snap_on = /** @type {(inputs: Map_Snap_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Slå på snapping`)
};

export const map_thickness = /** @type {(inputs: Map_ThicknessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tjocklek`)
};

export const map_title = /** @type {(inputs: Map_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Karta`)
};

export const map_tool_area = /** @type {(inputs: Map_Tool_AreaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Område`)
};

export const map_tool_cased_opening = /** @type {(inputs: Map_Tool_Cased_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Höljesöppning`)
};

export const map_tool_cut_opening = /** @type {(inputs: Map_Tool_Cut_OpeningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skär en öppning`)
};

export const map_tool_door = /** @type {(inputs: Map_Tool_DoorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dörr`)
};

export const map_tool_draw_walls = /** @type {(inputs: Map_Tool_Draw_WallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rita väggar`)
};

export const map_tool_length = /** @type {(inputs: Map_Tool_LengthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Längd`)
};

export const map_tool_measure = /** @type {(inputs: Map_Tool_MeasureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mät`)
};

export const map_tool_move = /** @type {(inputs: Map_Tool_MoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flytta`)
};

export const map_tool_resize = /** @type {(inputs: Map_Tool_ResizeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra storlek`)
};

export const map_tool_rotate = /** @type {(inputs: Map_Tool_RotateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rotera`)
};

export const map_tool_select = /** @type {(inputs: Map_Tool_SelectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markera`)
};

export const map_tool_stamp_room = /** @type {(inputs: Map_Tool_Stamp_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stämpla ett rum`)
};

export const map_tool_window = /** @type {(inputs: Map_Tool_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fönster`)
};

export const map_undo = /** @type {(inputs: Map_UndoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ångra`)
};

export const map_unlink_room = /** @type {(inputs: Map_Unlink_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort länken till rummet`)
};

export const map_unlock_room = /** @type {(inputs: Map_Unlock_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lås upp rummet`)
};

export const map_view_connectivity = /** @type {(inputs: Map_View_ConnectivityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anslutningar`)
};

export const map_view_light = /** @type {(inputs: Map_View_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljus`)
};

export const map_view_picker = /** @type {(inputs: Map_View_PickerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kartvy`)
};

export const map_view_temperature = /** @type {(inputs: Map_View_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Temperatur`)
};

export const map_wall_thickness_aria = /** @type {(inputs: Map_Wall_Thickness_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Väggtjocklek i meter`)
};

export const member_add_failed = /** @type {(inputs: Member_Add_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att lägga till medlemmen.`)
};

export const member_empty = /** @type {(inputs: Member_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga medlemmar`)
};

export const member_more = /** @type {(inputs: Member_MoreInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`+${i?.count} fler`)
};

export const member_search = /** @type {(inputs: Member_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland medlemmar…`)
};

export const nav_action = /** @type {(inputs: Nav_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Handling`)
};

export const nav_active_alarms = /** @type {(inputs: Nav_Active_AlarmsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} aktivt larm`);
	return /** @type {LocalizedString} */ (`${i?.count} aktiva larm`)
	
};

export const nav_activity = /** @type {(inputs: Nav_ActivityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivitet`)
};

export const nav_alarms = /** @type {(inputs: Nav_AlarmsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Larm`)
};

export const nav_audit = /** @type {(inputs: Nav_AuditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Granskningslogg`)
};

export const nav_automations = /** @type {(inputs: Nav_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatiseringar`)
};

export const nav_chat = /** @type {(inputs: Nav_ChatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chatt`)
};

export const nav_dashboard = /** @type {(inputs: Nav_DashboardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instrumentpanel`)
};

export const nav_data_viewer = /** @type {(inputs: Nav_Data_ViewerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Datavisare`)
};

export const nav_devices = /** @type {(inputs: Nav_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheter`)
};

export const nav_effects = /** @type {(inputs: Nav_EffectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekter`)
};

export const nav_groups = /** @type {(inputs: Nav_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grupper`)
};

export const nav_integrations = /** @type {(inputs: Nav_IntegrationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Integrationer`)
};

export const nav_log_out = /** @type {(inputs: Nav_Log_OutInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Logga ut (${i?.name})`)
};

export const nav_logs = /** @type {(inputs: Nav_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loggar`)
};

export const nav_maintenance = /** @type {(inputs: Nav_MaintenanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Underhåll`)
};

export const nav_maintenance_tasks = /** @type {(inputs: Nav_Maintenance_TasksInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} underhållsuppgift`);
	return /** @type {LocalizedString} */ (`${i?.count} underhållsuppgifter`)
	
};

export const nav_map = /** @type {(inputs: Nav_MapInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Karta`)
};

export const nav_menu = /** @type {(inputs: Nav_MenuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meny`)
};

export const nav_monitoring = /** @type {(inputs: Nav_MonitoringInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övervakning`)
};

export const nav_profile = /** @type {(inputs: Nav_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil`)
};

export const nav_rooms = /** @type {(inputs: Nav_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const nav_scenes = /** @type {(inputs: Nav_ScenesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scener`)
};

export const nav_settings = /** @type {(inputs: Nav_SettingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inställningar`)
};

export const nav_signed_in_as = /** @type {(inputs: Nav_Signed_In_AsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Inloggad som ${i?.name}`)
};

export const nav_system = /** @type {(inputs: Nav_SystemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`System`)
};

export const nav_things = /** @type {(inputs: Nav_ThingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Saker`)
};

export const nav_users = /** @type {(inputs: Nav_UsersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användare`)
};

export const nav_webhooks = /** @type {(inputs: Nav_WebhooksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhooks`)
};

export const passkey_add = /** @type {(inputs: Passkey_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till nyckel`)
};

export const passkey_add_help = /** @type {(inputs: Passkey_Add_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräfta din identitet och välj sedan var nyckeln ska sparas.`)
};

export const passkey_added = /** @type {(inputs: Passkey_AddedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Tillagd ${i?.date}`)
};

export const passkey_already_added = /** @type {(inputs: Passkey_Already_AddedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nyckeln är redan registrerad.`)
};

export const passkey_confirmation_failed = /** @type {(inputs: Passkey_Confirmation_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att bekräfta din identitet. Försök igen.`)
};

export const passkey_empty = /** @type {(inputs: Passkey_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in utan lösenord med fingeravtryck, ansiktsigenkänning eller enhetens PIN-kod.`)
};

export const passkey_failed = /** @type {(inputs: Passkey_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att verifiera nyckeln. Försök igen.`)
};

export const passkey_fallback = /** @type {(inputs: Passkey_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nyckel`)
};

export const passkey_load_failed = /** @type {(inputs: Passkey_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att läsa in dina nycklar.`)
};

export const passkey_login = /** @type {(inputs: Passkey_LoginInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in med nyckel`)
};

export const passkey_name = /** @type {(inputs: Passkey_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn (valfritt)`)
};

export const passkey_or = /** @type {(inputs: Passkey_OrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`eller`)
};

export const passkey_password_instead = /** @type {(inputs: Passkey_Password_InsteadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd lösenord i stället`)
};

export const passkey_remove = /** @type {(inputs: Passkey_RemoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort nyckel`)
};

export const passkey_remove_help = /** @type {(inputs: Passkey_Remove_HelpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Du kan inte längre logga in i Hive med ”${i?.name}”. Du kan också ta bort nyckeln från din lösenordshanterare.`)
};

export const passkey_remove_label = /** @type {(inputs: Passkey_Remove_LabelInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort ${i?.name}`)
};

export const passkey_rename = /** @type {(inputs: Passkey_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt namn på nyckel`)
};

export const passkey_rename_help = /** @type {(inputs: Passkey_Rename_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namnet visas bara i din Hive-profil.`)
};

export const passkey_rename_label = /** @type {(inputs: Passkey_Rename_LabelInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Byt namn på ${i?.name}`)
};

export const passkey_save_failed = /** @type {(inputs: Passkey_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara din nyckel. Försök igen.`)
};

export const passkey_title = /** @type {(inputs: Passkey_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nycklar`)
};

export const passkey_unavailable = /** @type {(inputs: Passkey_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nycklar kräver en webbläsare med stöd för nycklar och en betrodd Hive-adress via HTTPS eller localhost.`)
};

export const passkey_unused = /** @type {(inputs: Passkey_UnusedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte använd än`)
};

export const passkey_used = /** @type {(inputs: Passkey_UsedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senast använd ${i?.date}`)
};

export const passkey_verify = /** @type {(inputs: Passkey_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräfta med en befintlig nyckel.`)
};

export const passkey_verify_instead = /** @type {(inputs: Passkey_Verify_InsteadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd en nyckel i stället`)
};

export const path_span = /** @type {(inputs: Path_SpanInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.span} m`)
};

export const pattern_add = /** @type {(inputs: Pattern_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till färgstopp`)
};

export const pattern_amber = /** @type {(inputs: Pattern_AmberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bärnsten`)
};

export const pattern_angle = /** @type {(inputs: Pattern_AngleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vinkel`)
};

export const pattern_apply = /** @type {(inputs: Pattern_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd`)
};

export const pattern_bend = /** @type {(inputs: Pattern_BendInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till böj`)
};

export const pattern_blossom = /** @type {(inputs: Pattern_BlossomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blomning`)
};

export const pattern_bounce = /** @type {(inputs: Pattern_BounceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Studs`)
};

export const pattern_breathe = /** @type {(inputs: Pattern_BreatheInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Andning`)
};

export const pattern_chase = /** @type {(inputs: Pattern_ChaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jakt`)
};

export const pattern_cycle = /** @type {(inputs: Pattern_CycleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cykel (sekunder)`)
};

export const pattern_expand = /** @type {(inputs: Pattern_ExpandInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Expandera`)
};

export const pattern_fill = /** @type {(inputs: Pattern_FillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fyll`)
};

export const pattern_flow = /** @type {(inputs: Pattern_FlowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flöde`)
};

export const pattern_forest = /** @type {(inputs: Pattern_ForestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skog`)
};

export const pattern_gradient = /** @type {(inputs: Pattern_GradientInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Övertoning`)
};

export const pattern_hex = /** @type {(inputs: Pattern_HexInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hexfärg`)
};

export const pattern_layout = /** @type {(inputs: Pattern_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Layout`)
};

export const pattern_master = /** @type {(inputs: Pattern_MasterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Total ljusstyrka`)
};

export const pattern_mirror = /** @type {(inputs: Pattern_MirrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spegla`)
};

export const pattern_motion = /** @type {(inputs: Pattern_MotionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rörelse`)
};

export const pattern_name = /** @type {(inputs: Pattern_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mönster`)
};

export const pattern_next_stop = /** @type {(inputs: Pattern_Next_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nästa färgstopp`)
};

export const pattern_none = /** @type {(inputs: Pattern_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget mönster`)
};

export const pattern_ocean = /** @type {(inputs: Pattern_OceanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hav`)
};

export const pattern_paint = /** @type {(inputs: Pattern_PaintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Måla zoner`)
};

export const pattern_paint_hint = /** @type {(inputs: Pattern_Paint_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dra längs ljuslisten för att välja flera zoner.`)
};

export const pattern_path = /** @type {(inputs: Pattern_PathInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sammanhängande bana`)
};

export const pattern_pause = /** @type {(inputs: Pattern_PauseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pausa förhandsvisning`)
};

export const pattern_play = /** @type {(inputs: Pattern_PlayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spela förhandsvisning`)
};

export const pattern_position = /** @type {(inputs: Pattern_PositionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Position`)
};

export const pattern_positions = /** @type {(inputs: Pattern_PositionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zoner`)
};

export const pattern_presets = /** @type {(inputs: Pattern_PresetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förval`)
};

export const pattern_prev_stop = /** @type {(inputs: Pattern_Prev_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Föregående färgstopp`)
};

export const pattern_preview = /** @type {(inputs: Pattern_PreviewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förhandsvisning`)
};

export const pattern_rainbow = /** @type {(inputs: Pattern_RainbowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Regnbåge`)
};

export const pattern_remove_stop = /** @type {(inputs: Pattern_Remove_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort färgstopp`)
};

export const pattern_repeat = /** @type {(inputs: Pattern_RepeatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Upprepa`)
};

export const pattern_reverse = /** @type {(inputs: Pattern_ReverseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vänd`)
};

export const pattern_save = /** @type {(inputs: Pattern_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spara som mönster`)
};

export const pattern_selected = /** @type {(inputs: Pattern_SelectedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Färgstopp ${i?.index} av ${i?.total}`)
};

export const pattern_solid = /** @type {(inputs: Pattern_SolidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En färg`)
};

export const pattern_static = /** @type {(inputs: Pattern_StaticInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stilla`)
};

export const pattern_stop = /** @type {(inputs: Pattern_StopInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Färgstopp ${i?.index}`)
};

export const pattern_sunset = /** @type {(inputs: Pattern_SunsetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Solnedgång`)
};

export const pattern_sweep = /** @type {(inputs: Pattern_SweepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Riktat svep`)
};

export const pattern_wave = /** @type {(inputs: Pattern_WaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Våg`)
};

export const pattern_width = /** @type {(inputs: Pattern_WidthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bredd`)
};

export const pattern_zone = /** @type {(inputs: Pattern_ZoneInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zon ${i?.index}`)
};

export const pattern_zone_count = /** @type {(inputs: Pattern_Zone_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} zon`);
	return /** @type {LocalizedString} */ (`${i?.count} zoner`)
	
};

export const profile_account = /** @type {(inputs: Profile_AccountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Konto`)
};

export const profile_avatar_clear_failed = /** @type {(inputs: Profile_Avatar_Clear_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort avatar.`)
};

export const profile_avatar_help = /** @type {(inputs: Profile_Avatar_HelpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`JPEG, PNG eller WebP. Max ${i?.size} MB.`)
};

export const profile_avatar_too_large = /** @type {(inputs: Profile_Avatar_Too_LargeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Bilden är för stor (max ${i?.size} MB).`)
};

export const profile_avatar_upload_failed = /** @type {(inputs: Profile_Avatar_Upload_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ladda upp avatar.`)
};

export const profile_change_avatar = /** @type {(inputs: Profile_Change_AvatarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt profilbild`)
};

export const profile_change_password = /** @type {(inputs: Profile_Change_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt lösenord`)
};

export const profile_current_password = /** @type {(inputs: Profile_Current_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktuellt lösenord`)
};

export const profile_display_name = /** @type {(inputs: Profile_Display_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visningsnamn`)
};

export const profile_display_name_empty = /** @type {(inputs: Profile_Display_Name_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visningsnamnet får inte vara tomt.`)
};

export const profile_haptics = /** @type {(inputs: Profile_HapticsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Haptics`)
};

export const profile_haptics_about = /** @type {(inputs: Profile_Haptics_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om haptik`)
};

export const profile_haptics_enable = /** @type {(inputs: Profile_Haptics_EnableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera haptik`)
};

export const profile_haptics_help = /** @type {(inputs: Profile_Haptics_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kort feedback för direkt interaktion på pekenheter som stöds.`)
};

export const profile_haptics_update_failed = /** @type {(inputs: Profile_Haptics_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera haptik.`)
};

export const profile_language = /** @type {(inputs: Profile_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Språk`)
};

export const profile_language_about = /** @type {(inputs: Profile_Language_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om språk`)
};

export const profile_language_help = /** @type {(inputs: Profile_Language_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändrar språket som används i hela Hive.`)
};

export const profile_language_update_failed = /** @type {(inputs: Profile_Language_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera språket`)
};

export const profile_login_again = /** @type {(inputs: Profile_Login_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in igen med ditt nya lösenord.`)
};

export const profile_member_since = /** @type {(inputs: Profile_Member_SinceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medlem sedan dess`)
};

export const profile_name_update_failed = /** @type {(inputs: Profile_Name_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera visningsnamnet.`)
};

export const profile_password_change_failed = /** @type {(inputs: Profile_Password_Change_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att byta lösenord.`)
};

export const profile_password_description = /** @type {(inputs: Profile_Password_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ditt nuvarande lösenord och välj sedan ett nytt.`)
};

export const profile_preferences = /** @type {(inputs: Profile_PreferencesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inställningar`)
};

export const profile_removing = /** @type {(inputs: Profile_RemovingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tar bort…`)
};

export const profile_sign_out_description = /** @type {(inputs: Profile_Sign_Out_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ogiltigförklara varje inloggad session för det här kontot, inklusive detta.`)
};

export const profile_sign_out_everywhere = /** @type {(inputs: Profile_Sign_Out_EverywhereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga ut överallt`)
};

export const profile_sign_out_failed = /** @type {(inputs: Profile_Sign_Out_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att logga ut överallt.`)
};

export const profile_sign_out_success = /** @type {(inputs: Profile_Sign_Out_SuccessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utloggad från alla enheter. Logga in igen.`)
};

export const profile_signing_out = /** @type {(inputs: Profile_Signing_OutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loggar ut…`)
};

export const profile_temperature_about = /** @type {(inputs: Profile_Temperature_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om temperaturenhet`)
};

export const profile_temperature_celsius = /** @type {(inputs: Profile_Temperature_CelsiusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Celsius (°C)`)
};

export const profile_temperature_fahrenheit = /** @type {(inputs: Profile_Temperature_FahrenheitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fahrenheit (°F)`)
};

export const profile_temperature_help = /** @type {(inputs: Profile_Temperature_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäller varhelst temperaturen visas. Värden lagras i Celsius.`)
};

export const profile_temperature_unit = /** @type {(inputs: Profile_Temperature_UnitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Temperaturenhet`)
};

export const profile_temperature_update_failed = /** @type {(inputs: Profile_Temperature_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera temperaturenheten.`)
};

export const profile_theme = /** @type {(inputs: Profile_ThemeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tema`)
};

export const profile_theme_about = /** @type {(inputs: Profile_Theme_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om tema`)
};

export const profile_theme_dark = /** @type {(inputs: Profile_Theme_DarkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mörk`)
};

export const profile_theme_help = /** @type {(inputs: Profile_Theme_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sparas per användare. Innan du loggar in följer sidor det senaste temat på den här enheten.`)
};

export const profile_theme_light = /** @type {(inputs: Profile_Theme_LightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljus`)
};

export const profile_theme_update_failed = /** @type {(inputs: Profile_Theme_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera temat.`)
};

export const profile_time_12_hour = /** @type {(inputs: Profile_Time_12_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`12 timmar`)
};

export const profile_time_24_hour = /** @type {(inputs: Profile_Time_24_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`24 timmar`)
};

export const profile_time_format = /** @type {(inputs: Profile_Time_FormatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidsformat`)
};

export const profile_time_format_about = /** @type {(inputs: Profile_Time_Format_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om tidsformat`)
};

export const profile_time_format_help = /** @type {(inputs: Profile_Time_Format_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidsformatet används överallt. Datum visas enligt din språkinställning.`)
};

export const profile_time_update_failed = /** @type {(inputs: Profile_Time_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera tidsformatet.`)
};

export const profile_username = /** @type {(inputs: Profile_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användarnamn`)
};

export const remove_all_devices = /** @type {(inputs: Remove_All_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort alla enheter`)
};

export const remove_device_failed = /** @type {(inputs: Remove_Device_FailedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort ${i?.name}. Försök igen.`)
};

export const remove_devices_failed = /** @type {(inputs: Remove_Devices_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort de valda enheterna. Försök igen.`)
};

export const remove_from_hive = /** @type {(inputs: Remove_From_HiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort från Hive`)
};

export const remove_impact = /** @type {(inputs: Remove_ImpactInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Berörda objekt (${i?.count})`)
};

export const remove_type = /** @type {(inputs: Remove_TypeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Skriv ”${i?.value}” för att bekräfta`)
};

export const remove_warning = /** @type {(inputs: Remove_WarningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inställningar, historik och referenser för enheterna raderas permanent i Hive. Delade automationer kan behöva åtgärdas. Enheterna förblir parkopplade.`)
};

export const room_add = /** @type {(inputs: Room_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till i rummet`)
};

export const room_add_description = /** @type {(inputs: Room_Add_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en eller flera enheter att lägga till i det här rummet.`)
};

export const room_add_device_group = /** @type {(inputs: Room_Add_Device_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till enhet eller grupp`)
};

export const room_add_generic = /** @type {(inputs: Room_Add_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till enheter`)
};

export const room_add_named = /** @type {(inputs: Room_Add_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till enheter till ${i?.name}`)
};

export const room_add_search_description = /** @type {(inputs: Room_Add_Search_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök efter enheter eller grupper att lägga till i det här rummet.`)
};

export const room_adjust_color = /** @type {(inputs: Room_Adjust_ColorInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Justera ${i?.name} färg`)
};

export const room_appliances = /** @type {(inputs: Room_AppliancesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vitvaror`)
};

export const room_create = /** @type {(inputs: Room_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa rum`)
};

export const room_create_description = /** @type {(inputs: Room_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ge ditt nya rum ett namn. Du kan lägga till enheter efteråt.`)
};

export const room_create_failed = /** @type {(inputs: Room_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa rummet.`)
};

export const room_create_first = /** @type {(inputs: Room_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa ditt första rum`)
};

export const room_create_more = /** @type {(inputs: Room_Create_MoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa fler`)
};

export const room_creating = /** @type {(inputs: Room_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapande…`)
};

export const room_delete = /** @type {(inputs: Room_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort rum`)
};

export const room_delete_description = /** @type {(inputs: Room_Delete_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det går inte att ångra.`)
};

export const room_delete_failed = /** @type {(inputs: Room_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort rummet.`)
};

export const room_delete_many_description = /** @type {(inputs: Room_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta tar permanent bort de valda rummen och tar bort deras enhetstilldelningar. Det går inte att ångra.`)
};

export const room_delete_many_failed = /** @type {(inputs: Room_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort rummen.`)
};

export const room_delete_many_title = /** @type {(inputs: Room_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} rum?`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} rum?`)
	
};

export const room_delete_named = /** @type {(inputs: Room_Delete_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}”?`)
};

export const room_drawer_description = /** @type {(inputs: Room_Drawer_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scener och ljus för det här rummet.`)
};

export const room_edit = /** @type {(inputs: Room_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera rum`)
};

export const room_generic = /** @type {(inputs: Room_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const room_lights = /** @type {(inputs: Room_LightsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lampor`)
};

export const room_members_empty = /** @type {(inputs: Room_Members_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga medlemmar`)
};

export const room_name = /** @type {(inputs: Room_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rumsnamn`)
};

export const room_no_match = /** @type {(inputs: Room_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga rum matchar dina filter.`)
};

export const room_none = /** @type {(inputs: Room_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga rum`)
};

export const room_rename_failed = /** @type {(inputs: Room_Rename_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att byta namn på rummet.`)
};

export const room_save_failed = /** @type {(inputs: Room_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att rädda rummet.`)
};

export const room_search = /** @type {(inputs: Room_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland rum…`)
};

export const saved_automation_reload_failed = /** @type {(inputs: Saved_Automation_Reload_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändringarna sparades. Hive kunde inte läsa in automationerna igen. Tidigare regler är fortfarande aktiva.`)
};

export const saved_scene_deactivation_failed = /** @type {(inputs: Saved_Scene_Deactivation_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scenen sparades. Hive kunde inte stoppa den aktiva scenen.`)
};

export const saved_timezone_failed = /** @type {(inputs: Saved_Timezone_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidszonen sparades. Automationer använder fortfarande den tidigare tidszonen.`)
};

export const scene_action_apply = /** @type {(inputs: Scene_Action_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera`)
};

export const scene_action_stop = /** @type {(inputs: Scene_Action_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stopp`)
};

export const scene_add_source = /** @type {(inputs: Scene_Add_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till källa`)
};

export const scene_back = /** @type {(inputs: Scene_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillbaka till scenerna`)
};

export const scene_choose_icon = /** @type {(inputs: Scene_Choose_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj scenikon`)
};

export const scene_create_add_selector = /** @type {(inputs: Scene_Create_Add_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till urval`)
};

export const scene_create_breadcrumb = /** @type {(inputs: Scene_Create_BreadcrumbInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

export const scene_create_building = /** @type {(inputs: Scene_Create_BuildingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byggnad…`)
};

export const scene_create_creating = /** @type {(inputs: Scene_Create_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapande…`)
};

export const scene_create_error_choose_vibe = /** @type {(inputs: Scene_Create_Error_Choose_VibeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj en stämning innan du fortsätter.`)
};

export const scene_create_error_create = /** @type {(inputs: Scene_Create_Error_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa scenen.`)
};

export const scene_create_full_color = /** @type {(inputs: Scene_Create_Full_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const scene_create_loading_gallery = /** @type {(inputs: Scene_Create_Loading_GalleryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar galleri`)
};

export const scene_create_name_placeholder = /** @type {(inputs: Scene_Create_Name_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kvällsglöd`)
};

export const scene_create_no_gallery = /** @type {(inputs: Scene_Create_No_GalleryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga galleriscener är tillgängliga.`)
};

export const scene_create_photo_atmosphere = /** @type {(inputs: Scene_Create_Photo_AtmosphereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fotostämning`)
};

export const scene_create_photo_formats = /** @type {(inputs: Scene_Create_Photo_FormatsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`JPEG, PNG, WebP eller annat format som webbläsaren stöder`)
};

export const scene_create_photo_privacy = /** @type {(inputs: Scene_Create_Photo_PrivacyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive använder ett litet färgprov; ditt foto stannar i den här webbläsaren.`)
};

export const scene_create_supporting_description = /** @type {(inputs: Scene_Create_Supporting_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till kontrollerbara enheter.`)
};

export const scene_create_turn_on = /** @type {(inputs: Scene_Create_Turn_OnInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Sväng ${i?.name} på`)
};

export const scene_create_vibe_preview_empty = /** @type {(inputs: Scene_Create_Vibe_Preview_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Din stämning visas här.`)
};

export const scene_create_whites_only = /** @type {(inputs: Scene_Create_Whites_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vitt`)
};

export const scene_editor_add = /** @type {(inputs: Scene_Editor_AddInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till`)
};

export const scene_editor_add_lighting_targets = /** @type {(inputs: Scene_Editor_Add_Lighting_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till rum eller enhet`)
};

export const scene_editor_add_selector = /** @type {(inputs: Scene_Editor_Add_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till urval`)
};

export const scene_editor_add_supporting = /** @type {(inputs: Scene_Editor_Add_SupportingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till kompletterande enheter`)
};

export const scene_editor_add_supporting_description = /** @type {(inputs: Scene_Editor_Add_Supporting_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till kontrollerbara icke-ljusenheter.`)
};

export const scene_editor_adjust_device = /** @type {(inputs: Scene_Editor_Adjust_DeviceInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Justera ${i?.name}`)
};

export const scene_editor_brightness = /** @type {(inputs: Scene_Editor_BrightnessInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljusstyrka`)
};

export const scene_editor_capture = /** @type {(inputs: Scene_Editor_CaptureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fånga`)
};

export const scene_editor_capture_all = /** @type {(inputs: Scene_Editor_Capture_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fånga alla`)
};

export const scene_editor_change = /** @type {(inputs: Scene_Editor_ChangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ändra`)
};

export const scene_editor_change_source = /** @type {(inputs: Scene_Editor_Change_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt källa`)
};

export const scene_editor_choose_effect = /** @type {(inputs: Scene_Editor_Choose_EffectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välj effekt för ${i?.name}`)
};

export const scene_editor_choose_targets = /** @type {(inputs: Scene_Editor_Choose_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj enheter, grupper eller rum.`)
};

export const scene_editor_clear = /** @type {(inputs: Scene_Editor_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa`)
};

export const scene_editor_clear_override = /** @type {(inputs: Scene_Editor_Clear_OverrideInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Rensa åsidosättning för ${i?.name}`)
};

export const scene_editor_color = /** @type {(inputs: Scene_Editor_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const scene_editor_devices = /** @type {(inputs: Scene_Editor_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheter`)
};

export const scene_editor_done = /** @type {(inputs: Scene_Editor_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar`)
};

export const scene_editor_edit = /** @type {(inputs: Scene_Editor_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera`)
};

export const scene_editor_edit_item = /** @type {(inputs: Scene_Editor_Edit_ItemInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Redigera ${i?.name}`)
};

export const scene_editor_edit_selector = /** @type {(inputs: Scene_Editor_Edit_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera urval`)
};

export const scene_editor_effect = /** @type {(inputs: Scene_Editor_EffectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effekt`)
};

export const scene_editor_empty = /** @type {(inputs: Scene_Editor_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tömma.`)
};

export const scene_editor_groups = /** @type {(inputs: Scene_Editor_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grupper`)
};

export const scene_editor_lighting = /** @type {(inputs: Scene_Editor_LightingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Belysning`)
};

export const scene_editor_live = /** @type {(inputs: Scene_Editor_LiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Live`)
};

export const scene_editor_live_power = /** @type {(inputs: Scene_Editor_Live_PowerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: strömstatus i realtid`)
};

export const scene_editor_motion_enabled = /** @type {(inputs: Scene_Editor_Motion_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rörelse aktiverad`)
};

export const scene_editor_movement = /** @type {(inputs: Scene_Editor_MovementInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rörelse`)
};

export const scene_editor_movement_alive = /** @type {(inputs: Scene_Editor_Movement_AliveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Levande`)
};

export const scene_editor_movement_flowing = /** @type {(inputs: Scene_Editor_Movement_FlowingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flytande`)
};

export const scene_editor_movement_gentle = /** @type {(inputs: Scene_Editor_Movement_GentleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mild`)
};

export const scene_editor_movement_still = /** @type {(inputs: Scene_Editor_Movement_StillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fortfarande`)
};

export const scene_editor_nesting_limit = /** @type {(inputs: Scene_Editor_Nesting_LimitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Häckningsgränsen nådd.`)
};

export const scene_editor_off = /** @type {(inputs: Scene_Editor_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Av`)
};

export const scene_editor_output_overloaded = /** @type {(inputs: Scene_Editor_Output_OverloadedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd färre Zigbee-lampor för att få rörelse igen.`)
};

export const scene_editor_output_too_fast = /** @type {(inputs: Scene_Editor_Output_Too_FastInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lamporna hinner inte med. Välj en cykellängd på minst ${i?.duration} för att få rörelse igen.`)
};

export const scene_editor_pace = /** @type {(inputs: Scene_Editor_PaceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cykellängd`)
};

export const scene_editor_power = /** @type {(inputs: Scene_Editor_PowerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På/av`)
};

export const scene_editor_remove = /** @type {(inputs: Scene_Editor_RemoveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort`)
};

export const scene_editor_remove_item = /** @type {(inputs: Scene_Editor_Remove_ItemInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort ${i?.name}`)
};

export const scene_editor_remove_source = /** @type {(inputs: Scene_Editor_Remove_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort källan`)
};

export const scene_editor_rooms = /** @type {(inputs: Scene_Editor_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const scene_editor_selector = /** @type {(inputs: Scene_Editor_SelectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Urval`)
};

export const scene_editor_selector_name = /** @type {(inputs: Scene_Editor_Selector_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Urvalets namn`)
};

export const scene_editor_set_power = /** @type {(inputs: Scene_Editor_Set_PowerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ställ in på/av för ${i?.name}`)
};

export const scene_editor_shuffle = /** @type {(inputs: Scene_Editor_ShuffleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blanda`)
};

export const scene_editor_simple = /** @type {(inputs: Scene_Editor_SimpleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enkel`)
};

export const scene_editor_state = /** @type {(inputs: Scene_Editor_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillstånd`)
};

export const scene_editor_supporting_devices = /** @type {(inputs: Scene_Editor_Supporting_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kompletterande enheter`)
};

export const scene_editor_targets = /** @type {(inputs: Scene_Editor_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäller för`)
};

export const scene_error_save = /** @type {(inputs: Scene_Error_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara scenen.`)
};

export const scene_fallback = /** @type {(inputs: Scene_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen`)
};

export const scene_generic = /** @type {(inputs: Scene_GenericInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scen`)
};

export const scene_incomplete = /** @type {(inputs: Scene_IncompleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En enhet har tagits bort. Kontrollera de återstående lamporna och spara scenen.`)
};

export const scene_loading = /** @type {(inputs: Scene_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar scen…`)
};

export const scene_name_aria = /** @type {(inputs: Scene_Name_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scennamn`)
};

export const scene_not_found = /** @type {(inputs: Scene_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Denna scen kunde inte hittas.`)
};

export const scenes_add_target = /** @type {(inputs: Scenes_Add_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till rum eller enhet`)
};

export const scenes_add_targets = /** @type {(inputs: Scenes_Add_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till rum eller enhet`)
};

export const scenes_add_targets_description = /** @type {(inputs: Scenes_Add_Targets_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj enheter, grupper eller rum att inkludera i den här scenen.`)
};

export const scenes_add_targets_to = /** @type {(inputs: Scenes_Add_Targets_ToInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lägg till rum eller enhet till ${i?.name}`)
};

export const scenes_apply = /** @type {(inputs: Scenes_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera scen`)
};

export const scenes_column_breakdown = /** @type {(inputs: Scenes_Column_BreakdownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Urval`)
};

export const scenes_column_created_by = /** @type {(inputs: Scenes_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapad av`)
};

export const scenes_column_name = /** @type {(inputs: Scenes_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const scenes_column_rooms = /** @type {(inputs: Scenes_Column_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const scenes_column_targets = /** @type {(inputs: Scenes_Column_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäller för`)
};

export const scenes_create = /** @type {(inputs: Scenes_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa scen`)
};

export const scenes_create_first = /** @type {(inputs: Scenes_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa din första scen`)
};

export const scenes_create_short = /** @type {(inputs: Scenes_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

export const scenes_delete_description = /** @type {(inputs: Scenes_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}"? Det går inte att ångra.`)
};

export const scenes_delete_many_description = /** @type {(inputs: Scenes_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta tar permanent bort de valda scenerna och deras kompositioner. Det går inte att ångra.`)
};

export const scenes_delete_many_title = /** @type {(inputs: Scenes_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} scen?`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} scener?`)
	
};

export const scenes_delete_title = /** @type {(inputs: Scenes_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort scen`)
};

export const scenes_device_count = /** @type {(inputs: Scenes_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} enhet`);
	return /** @type {LocalizedString} */ (`${i?.count} enheter`)
	
};

export const scenes_devices = /** @type {(inputs: Scenes_DevicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enheter`)
};

export const scenes_edit = /** @type {(inputs: Scenes_EditInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera scen`)
};

export const scenes_empty = /** @type {(inputs: Scenes_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga scener`)
};

export const scenes_error_apply = /** @type {(inputs: Scenes_Error_ApplyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att aktivera scenen.`)
};

export const scenes_error_delete = /** @type {(inputs: Scenes_Error_DeleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort scenen.`)
};

export const scenes_error_delete_many = /** @type {(inputs: Scenes_Error_Delete_ManyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort scenerna.`)
};

export const scenes_error_icon = /** @type {(inputs: Scenes_Error_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ändra ikonen.`)
};

export const scenes_error_rename = /** @type {(inputs: Scenes_Error_RenameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att byta namn på scenen.`)
};

export const scenes_error_stop = /** @type {(inputs: Scenes_Error_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte stoppa scenen.`)
};

export const scenes_error_update = /** @type {(inputs: Scenes_Error_UpdateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera scenen.`)
};

export const scenes_filter_device = /** @type {(inputs: Scenes_Filter_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const scenes_filter_empty = /** @type {(inputs: Scenes_Filter_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tömma`)
};

export const scenes_filter_room = /** @type {(inputs: Scenes_Filter_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const scenes_filter_target = /** @type {(inputs: Scenes_Filter_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gäller för`)
};

export const scenes_groups = /** @type {(inputs: Scenes_GroupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grupper`)
};

export const scenes_loading = /** @type {(inputs: Scenes_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läser in scener…`)
};

export const scenes_member_count = /** @type {(inputs: Scenes_Member_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} medlem`);
	return /** @type {LocalizedString} */ (`${i?.count} medlemmar`)
	
};

export const scenes_no_match = /** @type {(inputs: Scenes_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga scener matchar dina filter.`)
};

export const scenes_no_targets = /** @type {(inputs: Scenes_No_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga mål`)
};

export const scenes_rooms = /** @type {(inputs: Scenes_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const scenes_search = /** @type {(inputs: Scenes_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland scener…`)
};

export const scenes_select = /** @type {(inputs: Scenes_SelectInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välja ${i?.name}`)
};

export const scenes_stop = /** @type {(inputs: Scenes_StopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stopp scen`)
};

export const scenes_target_count = /** @type {(inputs: Scenes_Target_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} mål`);
	return /** @type {LocalizedString} */ (`${i?.count} mål`)
	
};

export const scenes_title = /** @type {(inputs: Scenes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scener`)
};

export const sensor_contact = /** @type {(inputs: Sensor_ContactInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontakt`)
};

export const sensor_details = /** @type {(inputs: Sensor_DetailsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sensordetaljer`)
};

export const sensor_device_posture = /** @type {(inputs: Sensor_Device_PostureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetens läge`)
};

export const sensor_door = /** @type {(inputs: Sensor_DoorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dörr`)
};

export const sensor_humidity = /** @type {(inputs: Sensor_HumidityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Luftfuktighet`)
};

export const sensor_illuminance = /** @type {(inputs: Sensor_IlluminanceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Belysningsstyrka`)
};

export const sensor_motion = /** @type {(inputs: Sensor_MotionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rörelse`)
};

export const sensor_no_readings = /** @type {(inputs: Sensor_No_ReadingsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga sensoravläsningar tillgängliga.`)
};

export const sensor_orientation = /** @type {(inputs: Sensor_OrientationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Orientering`)
};

export const sensor_presence = /** @type {(inputs: Sensor_PresenceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Närvaro`)
};

export const sensor_pressure = /** @type {(inputs: Sensor_PressureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tryck`)
};

export const sensor_temperature = /** @type {(inputs: Sensor_TemperatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Temperatur`)
};

export const sensor_window = /** @type {(inputs: Sensor_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fönster`)
};

export const settings_history = /** @type {(inputs: Settings_HistoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Historik`)
};

export const settings_internals = /** @type {(inputs: Settings_InternalsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avancerat`)
};

export const settings_log_debug = /** @type {(inputs: Settings_Log_DebugInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Felsökning`)
};

export const settings_log_error = /** @type {(inputs: Settings_Log_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel`)
};

export const settings_log_info = /** @type {(inputs: Settings_Log_InfoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Info`)
};

export const settings_log_level = /** @type {(inputs: Settings_Log_LevelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loggnivå`)
};

export const settings_log_warn = /** @type {(inputs: Settings_Log_WarnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varna`)
};

export const settings_retention_aria = /** @type {(inputs: Settings_Retention_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lagringstid i dagar`)
};

export const settings_retention_days = /** @type {(inputs: Settings_Retention_DaysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lagringstid (dagar)`)
};

export const settings_retention_help = /** @type {(inputs: Settings_Retention_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetsdata som är äldre än så rensas var 6:e timme.`)
};

export const settings_retention_invalid = /** @type {(inputs: Settings_Retention_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett antal dagar större än noll.`)
};

export const settings_save_failed = /** @type {(inputs: Settings_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara inställningarna.`)
};

export const settings_time_zone = /** @type {(inputs: Settings_Time_ZoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tidszon`)
};

export const settings_time_zone_browser = /** @type {(inputs: Settings_Time_Zone_BrowserInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.zone} (den här webbläsaren)`)
};

export const settings_time_zone_help = /** @type {(inputs: Settings_Time_Zone_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scheman, tidsfönster och veckodagar i automationer följer den här tidszonen.`)
};

export const settings_time_zone_search = /** @type {(inputs: Settings_Time_Zone_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök tidszoner`)
};

export const settings_time_zone_server = /** @type {(inputs: Settings_Time_Zone_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverns lokala tid`)
};

export const shared_actions = /** @type {(inputs: Shared_ActionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Åtgärder`)
};

export const shared_add_items = /** @type {(inputs: Shared_Add_ItemsInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Lägg till ${i?.count} objekt`);
	return /** @type {LocalizedString} */ (`Lägg till ${i?.count} objekt`)
	
};

export const shared_batch_actions = /** @type {(inputs: Shared_Batch_ActionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Batchåtgärder`)
};

export const shared_choose_icon = /** @type {(inputs: Shared_Choose_IconInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ikon`)
};

export const shared_clear_selection = /** @type {(inputs: Shared_Clear_SelectionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa val`)
};

export const shared_columns = /** @type {(inputs: Shared_ColumnsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kolumner`)
};

export const shared_columns_restore = /** @type {(inputs: Shared_Columns_RestoreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Återställ standardinställningar`)
};

export const shared_columns_show = /** @type {(inputs: Shared_Columns_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Redigera kolumner`)
};

export const shared_date_end = /** @type {(inputs: Shared_Date_EndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avsluta`)
};

export const shared_date_from = /** @type {(inputs: Shared_Date_FromInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Från`)
};

export const shared_date_last_days = /** @type {(inputs: Shared_Date_Last_DaysInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Sista ${i?.count} dagar`)
};

export const shared_date_last_hour = /** @type {(inputs: Shared_Date_Last_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sista timmen`)
};

export const shared_date_last_hours = /** @type {(inputs: Shared_Date_Last_HoursInputs) => LocalizedString} */ (i) => {
	const countPlural = registry.plural("sv", i?.count, {});return /** @type {LocalizedString} */ (`Sista ${i?.count} timmar`)
};

export const shared_date_last_year = /** @type {(inputs: Shared_Date_Last_YearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förra året`)
};

export const shared_date_pick_range = /** @type {(inputs: Shared_Date_Pick_RangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett intervall`)
};

export const shared_date_range = /** @type {(inputs: Shared_Date_RangeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Datumintervall`)
};

export const shared_date_start = /** @type {(inputs: Shared_Date_StartInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Start`)
};

export const shared_date_to = /** @type {(inputs: Shared_Date_ToInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Till`)
};

export const shared_device_count = /** @type {(inputs: Shared_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} enhet`);
	return /** @type {LocalizedString} */ (`${i?.count} enheter`)
	
};

export const shared_filters = /** @type {(inputs: Shared_FiltersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Filter`)
};

export const shared_group_count = /** @type {(inputs: Shared_Group_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} grupp`);
	return /** @type {LocalizedString} */ (`${i?.count} grupper`)
	
};

export const shared_member_count = /** @type {(inputs: Shared_Member_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} medlem`);
	return /** @type {LocalizedString} */ (`${i?.count} medlemmar`)
	
};

export const shared_multi_room = /** @type {(inputs: Shared_Multi_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flera rum`)
};

export const shared_next_month = /** @type {(inputs: Shared_Next_MonthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nästa månad`)
};

export const shared_no_matches = /** @type {(inputs: Shared_No_MatchesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga matchningar.`)
};

export const shared_no_results = /** @type {(inputs: Shared_No_ResultsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga resultat.`)
};

export const shared_no_results_found = /** @type {(inputs: Shared_No_Results_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga resultat hittades.`)
};

export const shared_no_targets = /** @type {(inputs: Shared_No_TargetsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga mål`)
};

export const shared_number_decrease = /** @type {(inputs: Shared_Number_DecreaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Minska värdet`)
};

export const shared_number_increase = /** @type {(inputs: Shared_Number_IncreaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öka värdet`)
};

export const shared_pick_item = /** @type {(inputs: Shared_Pick_ItemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett föremål.`)
};

export const shared_previous_month = /** @type {(inputs: Shared_Previous_MonthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Föregående månad`)
};

export const shared_room_count = /** @type {(inputs: Shared_Room_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} rum`);
	return /** @type {LocalizedString} */ (`${i?.count} rum`)
	
};

export const shared_select_all = /** @type {(inputs: Shared_Select_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj alla`)
};

export const shared_select_all_rows = /** @type {(inputs: Shared_Select_All_RowsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj alla rader`)
};

export const shared_select_item = /** @type {(inputs: Shared_Select_ItemInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Välja ${i?.name}`)
};

export const shared_select_row = /** @type {(inputs: Shared_Select_RowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj rad`)
};

export const shared_selected_count = /** @type {(inputs: Shared_Selected_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} har valts`);
	return /** @type {LocalizedString} */ (`${i?.count} har valts`)
	
};

export const shared_selector_count = /** @type {(inputs: Shared_Selector_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} urval`);
	return /** @type {LocalizedString} */ (`${i?.count} urval`)
	
};

export const shared_show_members = /** @type {(inputs: Shared_Show_MembersInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Visa medlemmar i ${i?.name}`)
};

export const shared_sidebar = /** @type {(inputs: Shared_SidebarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sidofält`)
};

export const shared_sidebar_description = /** @type {(inputs: Shared_Sidebar_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visar den mobila navigeringen.`)
};

export const shared_sidebar_toggle = /** @type {(inputs: Shared_Sidebar_ToggleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Växla sidofältet`)
};

export const shared_unsaved_description = /** @type {(inputs: Shared_Unsaved_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Du har osparade ändringar som kommer att gå förlorade om du lämnar den här sidan.`)
};

export const shared_unsaved_leave = /** @type {(inputs: Shared_Unsaved_LeaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lämna utan att spara`)
};

export const shared_unsaved_stay = /** @type {(inputs: Shared_Unsaved_StayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stanna`)
};

export const shared_unsaved_title = /** @type {(inputs: Shared_Unsaved_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Osparade ändringar`)
};

export const shared_view_cards = /** @type {(inputs: Shared_View_CardsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kort`)
};

export const shared_view_cards_aria = /** @type {(inputs: Shared_View_Cards_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kortvy`)
};

export const shared_view_table = /** @type {(inputs: Shared_View_TableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tabell`)
};

export const shared_view_table_aria = /** @type {(inputs: Shared_View_Table_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tabellvy`)
};

export const standard_room_apartment = /** @type {(inputs: Standard_Room_ApartmentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägenhet`)
};

export const standard_room_attic = /** @type {(inputs: Standard_Room_AtticInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vind`)
};

export const standard_room_backyard = /** @type {(inputs: Standard_Room_BackyardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bakgård`)
};

export const standard_room_balcony = /** @type {(inputs: Standard_Room_BalconyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Balkong`)
};

export const standard_room_basement = /** @type {(inputs: Standard_Room_BasementInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källare`)
};

export const standard_room_bathroom = /** @type {(inputs: Standard_Room_BathroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Badrum`)
};

export const standard_room_bedroom = /** @type {(inputs: Standard_Room_BedroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sovrum`)
};

export const standard_room_boiler_room = /** @type {(inputs: Standard_Room_Boiler_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pannrum`)
};

export const standard_room_cellar = /** @type {(inputs: Standard_Room_CellarInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jordkällare`)
};

export const standard_room_childrens_room = /** @type {(inputs: Standard_Room_Childrens_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Barnrum`)
};

export const standard_room_closet = /** @type {(inputs: Standard_Room_ClosetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klädkammare`)
};

export const standard_room_conservatory = /** @type {(inputs: Standard_Room_ConservatoryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vinterträdgård`)
};

export const standard_room_courtyard = /** @type {(inputs: Standard_Room_CourtyardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Innergård`)
};

export const standard_room_deck = /** @type {(inputs: Standard_Room_DeckInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Altan`)
};

export const standard_room_dining_room = /** @type {(inputs: Standard_Room_Dining_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Matsal`)
};

export const standard_room_dressing_room = /** @type {(inputs: Standard_Room_Dressing_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Omklädningsrum`)
};

export const standard_room_driveway = /** @type {(inputs: Standard_Room_DrivewayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppfart`)
};

export const standard_room_entryway = /** @type {(inputs: Standard_Room_EntrywayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hall`)
};

export const standard_room_front_yard = /** @type {(inputs: Standard_Room_Front_YardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Framsida`)
};

export const standard_room_game_room = /** @type {(inputs: Standard_Room_Game_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelrum`)
};

export const standard_room_garage = /** @type {(inputs: Standard_Room_GarageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Garage`)
};

export const standard_room_garden = /** @type {(inputs: Standard_Room_GardenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trädgård`)
};

export const standard_room_greenhouse = /** @type {(inputs: Standard_Room_GreenhouseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Växthus`)
};

export const standard_room_guest_bathroom = /** @type {(inputs: Standard_Room_Guest_BathroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gästbadrum`)
};

export const standard_room_guest_bedroom = /** @type {(inputs: Standard_Room_Guest_BedroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gästsovrum`)
};

export const standard_room_guest_room = /** @type {(inputs: Standard_Room_Guest_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gästrum`)
};

export const standard_room_gym = /** @type {(inputs: Standard_Room_GymInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gym`)
};

export const standard_room_hallway = /** @type {(inputs: Standard_Room_HallwayInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Korridor`)
};

export const standard_room_home_office = /** @type {(inputs: Standard_Room_Home_OfficeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hemmakontor`)
};

export const standard_room_home_theater = /** @type {(inputs: Standard_Room_Home_TheaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hemmabio`)
};

export const standard_room_kitchen = /** @type {(inputs: Standard_Room_KitchenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kök`)
};

export const standard_room_kitchenette = /** @type {(inputs: Standard_Room_KitchenetteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kokvrå`)
};

export const standard_room_landing = /** @type {(inputs: Standard_Room_LandingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trappavsats`)
};

export const standard_room_laundry_room = /** @type {(inputs: Standard_Room_Laundry_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tvättstuga`)
};

export const standard_room_library = /** @type {(inputs: Standard_Room_LibraryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bibliotek`)
};

export const standard_room_living_room = /** @type {(inputs: Standard_Room_Living_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vardagsrum`)
};

export const standard_room_lobby = /** @type {(inputs: Standard_Room_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Foajé`)
};

export const standard_room_master_bathroom = /** @type {(inputs: Standard_Room_Master_BathroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Privat badrum`)
};

export const standard_room_master_bedroom = /** @type {(inputs: Standard_Room_Master_BedroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Huvudsovrum`)
};

export const standard_room_media_room = /** @type {(inputs: Standard_Room_Media_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mediarum`)
};

export const standard_room_mudroom = /** @type {(inputs: Standard_Room_MudroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Groventré`)
};

export const standard_room_music_room = /** @type {(inputs: Standard_Room_Music_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Musikrum`)
};

export const standard_room_nursery = /** @type {(inputs: Standard_Room_NurseryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Barnkammare`)
};

export const standard_room_office = /** @type {(inputs: Standard_Room_OfficeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontor`)
};

export const standard_room_pantry = /** @type {(inputs: Standard_Room_PantryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skafferi`)
};

export const standard_room_parking = /** @type {(inputs: Standard_Room_ParkingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parkering`)
};

export const standard_room_patio = /** @type {(inputs: Standard_Room_PatioInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uteplats`)
};

export const standard_room_playroom = /** @type {(inputs: Standard_Room_PlayroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lekrum`)
};

export const standard_room_pool = /** @type {(inputs: Standard_Room_PoolInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pool`)
};

export const standard_room_porch = /** @type {(inputs: Standard_Room_PorchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Veranda`)
};

export const standard_room_powder_room = /** @type {(inputs: Standard_Room_Powder_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gästtoalett`)
};

export const standard_room_reception = /** @type {(inputs: Standard_Room_ReceptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Reception`)
};

export const standard_room_roof = /** @type {(inputs: Standard_Room_RoofInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tak`)
};

export const standard_room_sauna = /** @type {(inputs: Standard_Room_SaunaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bastu`)
};

export const standard_room_server_room = /** @type {(inputs: Standard_Room_Server_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverrum`)
};

export const standard_room_shed = /** @type {(inputs: Standard_Room_ShedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skjul`)
};

export const standard_room_shower_room = /** @type {(inputs: Standard_Room_Shower_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Duschrum`)
};

export const standard_room_spa = /** @type {(inputs: Standard_Room_SpaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spa`)
};

export const standard_room_staircase = /** @type {(inputs: Standard_Room_StaircaseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trappa`)
};

export const standard_room_storage_room = /** @type {(inputs: Standard_Room_Storage_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förråd`)
};

export const standard_room_studio = /** @type {(inputs: Standard_Room_StudioInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Studio`)
};

export const standard_room_study = /** @type {(inputs: Standard_Room_StudyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Arbetsrum`)
};

export const standard_room_sunroom = /** @type {(inputs: Standard_Room_SunroomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uterum`)
};

export const standard_room_terrace = /** @type {(inputs: Standard_Room_TerraceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Terrass`)
};

export const standard_room_toilet = /** @type {(inputs: Standard_Room_ToiletInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Toalett`)
};

export const standard_room_utility_room = /** @type {(inputs: Standard_Room_Utility_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grovkök`)
};

export const standard_room_waiting_room = /** @type {(inputs: Standard_Room_Waiting_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Väntrum`)
};

export const standard_room_walk_in_closet = /** @type {(inputs: Standard_Room_Walk_In_ClosetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klädkammare`)
};

export const standard_room_wardrobe = /** @type {(inputs: Standard_Room_WardrobeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Garderob`)
};

export const standard_room_workshop = /** @type {(inputs: Standard_Room_WorkshopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verkstad`)
};

export const state_absent = /** @type {(inputs: State_AbsentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen närvaro`)
};

export const state_active = /** @type {(inputs: State_ActiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiv`)
};

export const state_available = /** @type {(inputs: State_AvailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillgänglig`)
};

export const state_battery = /** @type {(inputs: State_BatteryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Batteri ${i?.percent}`)
};

export const state_clear = /** @type {(inputs: State_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa`)
};

export const state_climate_target = /** @type {(inputs: State_Climate_TargetInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mål ${i?.temperature}`)
};

export const state_closed = /** @type {(inputs: State_ClosedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stängt`)
};

export const state_inactive = /** @type {(inputs: State_InactiveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiv`)
};

export const state_light_on_brightness = /** @type {(inputs: State_Light_On_BrightnessInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`På · ${i?.percent}`)
};

export const state_motion_detected = /** @type {(inputs: State_Motion_DetectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rörelse upptäckt`)
};

export const state_no_data = /** @type {(inputs: State_No_DataInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga data`)
};

export const state_no_motion = /** @type {(inputs: State_No_MotionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen rörelse`)
};

export const state_occupied = /** @type {(inputs: State_OccupiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ockuperade`)
};

export const state_off = /** @type {(inputs: State_OffInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Av`)
};

export const state_on = /** @type {(inputs: State_OnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`På`)
};

export const state_open = /** @type {(inputs: State_OpenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öppet`)
};

export const state_plug_power = /** @type {(inputs: State_Plug_PowerInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.state} · ${i?.power}`)
};

export const state_present = /** @type {(inputs: State_PresentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Närvarande`)
};

export const state_unavailable = /** @type {(inputs: State_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte tillgänglig`)
};

export const state_unknown = /** @type {(inputs: State_UnknownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Okänt`)
};

export const static_app_description = /** @type {(inputs: Static_App_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Panel för hemautomatisering`)
};

export const target_cap_dimming = /** @type {(inputs: Target_Cap_DimmingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dimning`)
};

export const target_cap_full_color = /** @type {(inputs: Target_Cap_Full_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fullfärg`)
};

export const target_cap_switchable = /** @type {(inputs: Target_Cap_SwitchableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Växlingsbar`)
};

export const target_cap_tunable_white = /** @type {(inputs: Target_Cap_Tunable_WhiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stämbar vit`)
};

export const target_connector_and = /** @type {(inputs: Target_Connector_AndInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`och`)
};

export const target_connector_or = /** @type {(inputs: Target_Connector_OrInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`eller`)
};

export const target_device_count = /** @type {(inputs: Target_Device_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} enhet`);
	return /** @type {LocalizedString} */ (`${i?.count} enheter`)
	
};

export const target_done_rule = /** @type {(inputs: Target_Done_RuleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klart – lägg till denna regel (Enter)`)
};

export const target_no_matches = /** @type {(inputs: Target_No_MatchesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga matchningar`)
};

export const target_op_excludes = /** @type {(inputs: Target_Op_ExcludesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`omfattar inte`)
};

export const target_op_includes = /** @type {(inputs: Target_Op_IncludesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inkluderar`)
};

export const target_op_includes_any = /** @type {(inputs: Target_Op_Includes_AnyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inkluderar någon av`)
};

export const target_op_includes_none = /** @type {(inputs: Target_Op_Includes_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inkluderar inget av`)
};

export const target_op_is = /** @type {(inputs: Target_Op_IsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`är`)
};

export const target_op_is_not = /** @type {(inputs: Target_Op_Is_NotInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`är inte`)
};

export const target_op_is_not_one_of = /** @type {(inputs: Target_Op_Is_Not_One_OfInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`är inte en av`)
};

export const target_op_is_one_of = /** @type {(inputs: Target_Op_Is_One_OfInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`är en av`)
};

export const target_placeholder_add_rule = /** @type {(inputs: Target_Placeholder_Add_RuleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till en regel…`)
};

export const target_placeholder_connector = /** @type {(inputs: Target_Placeholder_ConnectorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`och/eller…`)
};

export const target_placeholder_field = /** @type {(inputs: Target_Placeholder_FieldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`fält…`)
};

export const target_placeholder_includes = /** @type {(inputs: Target_Placeholder_IncludesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`inkluderar…`)
};

export const target_placeholder_operator = /** @type {(inputs: Target_Placeholder_OperatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`är/är inte…`)
};

export const target_placeholder_value = /** @type {(inputs: Target_Placeholder_ValueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`värde…`)
};

export const target_remove_rule = /** @type {(inputs: Target_Remove_RuleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort regeln`)
};

export const target_removed = /** @type {(inputs: Target_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} (borttaget)`)
};

export const target_subject_device = /** @type {(inputs: Target_Subject_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const target_subject_device_role = /** @type {(inputs: Target_Subject_Device_RoleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetsroll`)
};

export const target_subject_device_type = /** @type {(inputs: Target_Subject_Device_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhetstyp`)
};

export const target_subject_group = /** @type {(inputs: Target_Subject_GroupInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grupp`)
};

export const target_subject_reported = /** @type {(inputs: Target_Subject_ReportedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rapporter`)
};

export const target_subject_room = /** @type {(inputs: Target_Subject_RoomInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rum`)
};

export const target_subject_writable = /** @type {(inputs: Target_Subject_WritableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan ställa in`)
};

export const target_type_filter = /** @type {(inputs: Target_Type_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skriv för att filtrera…`)
};

export const temperature_picker_aria = /** @type {(inputs: Temperature_Picker_AriaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färgtemperatur från varmt till kallt`)
};

export const time_hours_ago = /** @type {(inputs: Time_Hours_AgoInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`för ${i?.count} tim sedan`)
};

export const time_just_now = /** @type {(inputs: Time_Just_NowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Just nu`)
};

export const time_minutes_ago = /** @type {(inputs: Time_Minutes_AgoInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`för ${i?.count} min sedan`)
};

export const translation_card = /** @type {(inputs: Translation_CardInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Översättning`)
};

export const translation_default_about = /** @type {(inputs: Translation_Default_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om standardspråk för innehåll`)
};

export const translation_default_help = /** @type {(inputs: Translation_Default_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anger källspråket för nya enheter. Befintliga namn ändras inte.`)
};

export const translation_default_language = /** @type {(inputs: Translation_Default_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Standardspråk för innehåll`)
};

export const translation_names = /** @type {(inputs: Translation_NamesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Översättningar`)
};

export const translation_source_language = /** @type {(inputs: Translation_Source_LanguageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källspråk`)
};

export const translation_standard_rooms = /** @type {(inputs: Translation_Standard_RoomsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Översätt vanliga rumsnamn`)
};

export const translation_standard_rooms_about = /** @type {(inputs: Translation_Standard_Rooms_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om översättning av rumsnamn`)
};

export const translation_standard_rooms_help = /** @type {(inputs: Translation_Standard_Rooms_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vanliga rumsnamn som känns igen översätts automatiskt. Egna namn ändras inte.`)
};

export const tuya_access_id = /** @type {(inputs: Tuya_Access_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Access ID / Client ID`)
};

export const tuya_access_secret = /** @type {(inputs: Tuya_Access_SecretInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Access Secret / Client Secret`)
};

export const tuya_cloud_services = /** @type {(inputs: Tuya_Cloud_ServicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hantera Tuyas molntjänster`)
};

export const tuya_cloud_step_account = /** @type {(inputs: Tuya_Cloud_Step_AccountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öppna Devices → Link App Account i projektet. Lägg till ditt konto och skanna QR-koden med appen.`)
};

export const tuya_cloud_step_app = /** @type {(inputs: Tuya_Cloud_Step_AppInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koppla enheten i Tuya Smart eller Smart Life på samma nätverk som Hive.`)
};

export const tuya_cloud_step_keys = /** @type {(inputs: Tuya_Cloud_Step_KeysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera Access ID och Access Secret från Overview. Välj rätt region i Hive, aktivera Tuya och spara.`)
};

export const tuya_cloud_step_managed = /** @type {(inputs: Tuya_Cloud_Step_ManagedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera Access ID från Overview. Välj rätt region i Hive, aktivera Tuya och spara.`)
};

export const tuya_cloud_step_project = /** @type {(inputs: Tuya_Cloud_Step_ProjectInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa ett Smart Home-projekt på Tuya Developer Platform. Välj det datacenter som hör till ditt appkonto.`)
};

export const tuya_local_control = /** @type {(inputs: Tuya_Local_ControlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hive använder Tuya Cloud för att hitta enheter och uppdatera deras nycklar. Enheter med giltiga nycklar kan styras lokalt även när molnplanen löpt ut.`)
};

export const tuya_region = /** @type {(inputs: Tuya_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Region`)
};

export const tuya_region_cn = /** @type {(inputs: Tuya_Region_CnInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kina`)
};

export const tuya_region_eu = /** @type {(inputs: Tuya_Region_EuInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`EU Central`)
};

export const tuya_region_in = /** @type {(inputs: Tuya_Region_InInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indien`)
};

export const tuya_region_us = /** @type {(inputs: Tuya_Region_UsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`USA`)
};

export const tuya_save_failed = /** @type {(inputs: Tuya_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara Tuya-konfigurationen.`)
};

export const tuya_secret_keep = /** @type {(inputs: Tuya_Secret_KeepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hemlig nyckel sparad. Lämna tomt för att behålla den`)
};

export const tuya_select_region = /** @type {(inputs: Tuya_Select_RegionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj region`)
};

export const users_cannot_delete_self = /** @type {(inputs: Users_Cannot_Delete_SelfInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Du kan inte ta bort dig själv`)
};

export const users_column_expires = /** @type {(inputs: Users_Column_ExpiresInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Går ut`)
};

export const users_column_name = /** @type {(inputs: Users_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const users_column_type = /** @type {(inputs: Users_Column_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

export const users_column_username = /** @type {(inputs: Users_Column_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användarnamn`)
};

export const users_create = /** @type {(inputs: Users_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa användare`)
};

export const users_create_description = /** @type {(inputs: Users_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varje användare har full administratörsbehörighet.`)
};

export const users_create_failed = /** @type {(inputs: Users_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte skapa användaren.`)
};

export const users_create_short = /** @type {(inputs: Users_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

export const users_creating = /** @type {(inputs: Users_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapande…`)
};

export const users_delete_description = /** @type {(inputs: Users_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Detta tar bort ${i?.name} permanent. Resurser som användaren skapade (scener, automatiseringar, grupper och rum) finns kvar utan attribution.`)
};

export const users_delete_failed = /** @type {(inputs: Users_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte ta bort användaren.`)
};

export const users_delete_many_description = /** @type {(inputs: Users_Delete_Many_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detta tar bort de valda kontona. Resurser som användare har skapat finns kvar utan attribution.`)
};

export const users_delete_many_failed = /** @type {(inputs: Users_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte ta bort kontona.`)
};

export const users_delete_many_title = /** @type {(inputs: Users_Delete_Many_TitleInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Ta bort ${i?.count} konto?`);
	return /** @type {LocalizedString} */ (`Ta bort ${i?.count} konton?`)
	
};

export const users_delete_title = /** @type {(inputs: Users_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort användare`)
};

export const users_deleted = /** @type {(inputs: Users_DeletedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} raderad`)
};

export const users_deleted_count = /** @type {(inputs: Users_Deleted_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} konto borttaget`);
	return /** @type {LocalizedString} */ (`${i?.count} konton borttagna`)
	
};

export const users_deleting = /** @type {(inputs: Users_DeletingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tar bort…`)
};

export const users_display_name = /** @type {(inputs: Users_Display_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visningsnamn`)
};

export const users_loading_accounts = /** @type {(inputs: Users_Loading_AccountsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läser in användare och gäster…`)
};

export const users_new_password = /** @type {(inputs: Users_New_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nytt lösenord`)
};

export const users_no_account_match = /** @type {(inputs: Users_No_Account_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga användare eller gäster matchar.`)
};

export const users_password_reset = /** @type {(inputs: Users_Password_ResetInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Lösenordsåterställning för ${i?.name}`)
};

export const users_reset_description = /** @type {(inputs: Users_Reset_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ange ett tillfälligt lösenord för ${i?.name}. Användaren loggas ut överallt och alla användarens nycklar tas bort.`)
};

export const users_reset_failed = /** @type {(inputs: Users_Reset_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att återställa lösenordet.`)
};

export const users_reset_password = /** @type {(inputs: Users_Reset_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Återställ lösenord`)
};

export const users_saving = /** @type {(inputs: Users_SavingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sparande…`)
};

export const users_search_accounts = /** @type {(inputs: Users_Search_AccountsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland användare och gäster…`)
};

export const users_type = /** @type {(inputs: Users_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användare`)
};

export const value_abnormal = /** @type {(inputs: Value_AbnormalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avvikande`)
};

export const value_auto = /** @type {(inputs: Value_AutoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auto`)
};

export const value_back = /** @type {(inputs: Value_BackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillbaka`)
};

export const value_both = /** @type {(inputs: Value_BothInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Både`)
};

export const value_cool = /** @type {(inputs: Value_CoolInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sval`)
};

export const value_down = /** @type {(inputs: Value_DownInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ner`)
};

export const value_dry = /** @type {(inputs: Value_DryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Torka`)
};

export const value_false = /** @type {(inputs: Value_FalseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Falsk`)
};

export const value_fan = /** @type {(inputs: Value_FanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fläkt`)
};

export const value_fan_only = /** @type {(inputs: Value_Fan_OnlyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Endast fläkt`)
};

export const value_front = /** @type {(inputs: Value_FrontInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Främre`)
};

export const value_heat = /** @type {(inputs: Value_HeatInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Värme`)
};

export const value_high = /** @type {(inputs: Value_HighInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hög`)
};

export const value_left = /** @type {(inputs: Value_LeftInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vänster`)
};

export const value_low = /** @type {(inputs: Value_LowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Låg`)
};

export const value_mid = /** @type {(inputs: Value_MidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Medel`)
};

export const value_normal = /** @type {(inputs: Value_NormalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Normal`)
};

export const value_right = /** @type {(inputs: Value_RightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rätt`)
};

export const value_tilt = /** @type {(inputs: Value_TiltInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lutning`)
};

export const value_true = /** @type {(inputs: Value_TrueInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sann`)
};

export const value_up = /** @type {(inputs: Value_UpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Upp`)
};

export const vibe_build_failed = /** @type {(inputs: Vibe_Build_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte skapa den här stämningen.`)
};

export const vibe_building = /** @type {(inputs: Vibe_BuildingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byggnad…`)
};

export const vibe_category_atmosphere = /** @type {(inputs: Vibe_Category_AtmosphereInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stämning`)
};

export const vibe_category_nature = /** @type {(inputs: Vibe_Category_NatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Natur`)
};

export const vibe_category_unknown = /** @type {(inputs: Vibe_Category_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.id}`)
};

export const vibe_category_whites = /** @type {(inputs: Vibe_Category_WhitesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vitt`)
};

export const vibe_choices_failed = /** @type {(inputs: Vibe_Choices_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ladda nästa alternativ.`)
};

export const vibe_choices_round = /** @type {(inputs: Vibe_Choices_RoundInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Guidade stämningsval, runda ${i?.round}`)
};

export const vibe_choose_closest = /** @type {(inputs: Vibe_Choose_ClosestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj den som passar bäst`)
};

export const vibe_choose_photo = /** @type {(inputs: Vibe_Choose_PhotoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj ett foto`)
};

export const vibe_colors = /** @type {(inputs: Vibe_ColorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const vibe_domain_full_color = /** @type {(inputs: Vibe_Domain_Full_ColorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Färg`)
};

export const vibe_domain_white_ambience = /** @type {(inputs: Vibe_Domain_White_AmbienceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vitt`)
};

export const vibe_gallery = /** @type {(inputs: Vibe_GalleryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Galleri`)
};

export const vibe_guide_amber = /** @type {(inputs: Vibe_Guide_AmberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bärnsten`)
};

export const vibe_guide_balanced = /** @type {(inputs: Vibe_Guide_BalancedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Balanserad`)
};

export const vibe_guide_brighter = /** @type {(inputs: Vibe_Guide_BrighterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ljusare`)
};

export const vibe_guide_candlelight = /** @type {(inputs: Vibe_Guide_CandlelightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Levande ljus`)
};

export const vibe_guide_cool = /** @type {(inputs: Vibe_Guide_CoolInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sval`)
};

export const vibe_guide_cooler = /** @type {(inputs: Vibe_Guide_CoolerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kylare`)
};

export const vibe_guide_daylight = /** @type {(inputs: Vibe_Guide_DaylightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dagsljus`)
};

export const vibe_guide_ember = /** @type {(inputs: Vibe_Guide_EmberInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Glöd`)
};

export const vibe_guide_gold = /** @type {(inputs: Vibe_Guide_GoldInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guld`)
};

export const vibe_guide_indigo = /** @type {(inputs: Vibe_Guide_IndigoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indigo`)
};

export const vibe_guide_lagoon = /** @type {(inputs: Vibe_Guide_LagoonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lagun`)
};

export const vibe_guide_leaf = /** @type {(inputs: Vibe_Guide_LeafInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blad`)
};

export const vibe_guide_meadow = /** @type {(inputs: Vibe_Guide_MeadowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Äng`)
};

export const vibe_guide_mint = /** @type {(inputs: Vibe_Guide_MintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mynta`)
};

export const vibe_guide_neutral = /** @type {(inputs: Vibe_Guide_NeutralInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neutral`)
};

export const vibe_guide_orchid = /** @type {(inputs: Vibe_Guide_OrchidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Orkidé`)
};

export const vibe_guide_rose = /** @type {(inputs: Vibe_Guide_RoseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ros`)
};

export const vibe_guide_sky = /** @type {(inputs: Vibe_Guide_SkyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Himmel`)
};

export const vibe_guide_softer = /** @type {(inputs: Vibe_Guide_SofterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mjukare`)
};

export const vibe_guide_unknown = /** @type {(inputs: Vibe_Guide_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Val ${i?.id}`)
};

export const vibe_guide_violet = /** @type {(inputs: Vibe_Guide_VioletInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Violett`)
};

export const vibe_guide_warm = /** @type {(inputs: Vibe_Guide_WarmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varm`)
};

export const vibe_guide_warmer = /** @type {(inputs: Vibe_Guide_WarmerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varmare`)
};

export const vibe_guided = /** @type {(inputs: Vibe_GuidedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guidad`)
};

export const vibe_load_failed = /** @type {(inputs: Vibe_Load_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ladda stämningsgalleriet.`)
};

export const vibe_loading_choices = /** @type {(inputs: Vibe_Loading_ChoicesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laddar val`)
};

export const vibe_photo = /** @type {(inputs: Vibe_PhotoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bild`)
};

export const vibe_photo_failed = /** @type {(inputs: Vibe_Photo_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att läsa fotot. Välj en annan bild.`)
};

export const vibe_preset_aurora_haze = /** @type {(inputs: Vibe_Preset_Aurora_HazeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Norrsken`)
};

export const vibe_preset_candlelight = /** @type {(inputs: Vibe_Preset_CandlelightInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Levande ljus`)
};

export const vibe_preset_cool_morning = /** @type {(inputs: Vibe_Preset_Cool_MorningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sval morgon`)
};

export const vibe_preset_ember_hearth = /** @type {(inputs: Vibe_Preset_Ember_HearthInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Glödhärd`)
};

export const vibe_preset_forest_canopy = /** @type {(inputs: Vibe_Preset_Forest_CanopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lövtak`)
};

export const vibe_preset_neutral_focus = /** @type {(inputs: Vibe_Preset_Neutral_FocusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neutralt fokus`)
};

export const vibe_preset_night_sky = /** @type {(inputs: Vibe_Preset_Night_SkyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Natthimmel`)
};

export const vibe_preset_ocean_drift = /** @type {(inputs: Vibe_Preset_Ocean_DriftInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Havsdjup`)
};

export const vibe_preset_sunset_glow = /** @type {(inputs: Vibe_Preset_Sunset_GlowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Solnedgångsglöd`)
};

export const vibe_preset_unknown = /** @type {(inputs: Vibe_Preset_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Förinställa ${i?.id}`)
};

export const vibe_preset_warm_evening = /** @type {(inputs: Vibe_Preset_Warm_EveningInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Varm kväll`)
};

export const vibe_preview_aria_empty = /** @type {(inputs: Vibe_Preview_Aria_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förhandsvisning av belysning`)
};

export const vibe_preview_aria_swatches = /** @type {(inputs: Vibe_Preview_Aria_SwatchesInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Förhandsvisning av belysning med ${i?.count} representativ färg`);
	return /** @type {LocalizedString} */ (`Förhandsvisning av belysning med ${i?.count} representativa färger`)
	
};

export const vibe_replace_photo = /** @type {(inputs: Vibe_Replace_PhotoInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byt ut foto`)
};

export const vibe_source_gallery_detail = /** @type {(inputs: Vibe_Source_Gallery_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utgå från en färdig stämning.`)
};

export const vibe_source_guided_detail = /** @type {(inputs: Vibe_Source_Guided_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa en stämning i tre till fem enkla steg.`)
};

export const vibe_source_individual = /** @type {(inputs: Vibe_Source_IndividualInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enskilda lampor`)
};

export const vibe_source_individual_detail = /** @type {(inputs: Vibe_Source_Individual_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Välj exakta tillstånd för lampor och enheter.`)
};

export const vibe_source_photo_detail = /** @type {(inputs: Vibe_Source_Photo_DetailInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gör om färgerna i en bild till ljus.`)
};

export const vibe_use = /** @type {(inputs: Vibe_UseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd stämning`)
};

export const vibe_whites = /** @type {(inputs: Vibe_WhitesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vitt`)
};

export const webhooks_accept_requests = /** @type {(inputs: Webhooks_Accept_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Acceptera inkommande förfrågningar`)
};

export const webhooks_automation_count = /** @type {(inputs: Webhooks_Automation_CountInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`${i?.count} automatisering`);
	return /** @type {LocalizedString} */ (`${i?.count} automatiseringar`)
	
};

export const webhooks_body_copied = /** @type {(inputs: Webhooks_Body_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Begäran är kopierad`)
};

export const webhooks_body_unavailable = /** @type {(inputs: Webhooks_Body_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Texten är inte tillgänglig för denna begäran.`)
};

export const webhooks_column_automations = /** @type {(inputs: Webhooks_Column_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Används i`)
};

export const webhooks_column_created_by = /** @type {(inputs: Webhooks_Column_Created_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapad av`)
};

export const webhooks_column_last_request = /** @type {(inputs: Webhooks_Column_Last_RequestInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste förfrågan`)
};

export const webhooks_column_name = /** @type {(inputs: Webhooks_Column_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Namn`)
};

export const webhooks_content = /** @type {(inputs: Webhooks_ContentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Innehåll`)
};

export const webhooks_copy_body = /** @type {(inputs: Webhooks_Copy_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera förfrågans text`)
};

export const webhooks_copy_url = /** @type {(inputs: Webhooks_Copy_UrlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera webhook-URL`)
};

export const webhooks_create = /** @type {(inputs: Webhooks_CreateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa webhook`)
};

export const webhooks_create_description = /** @type {(inputs: Webhooks_Create_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa en slutpunkt som tar emot externa händelser.`)
};

export const webhooks_create_failed = /** @type {(inputs: Webhooks_Create_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att skapa webhook.`)
};

export const webhooks_create_first = /** @type {(inputs: Webhooks_Create_FirstInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa din första webhook`)
};

export const webhooks_create_short = /** @type {(inputs: Webhooks_Create_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

export const webhooks_creating = /** @type {(inputs: Webhooks_CreatingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapande…`)
};

export const webhooks_delete_description = /** @type {(inputs: Webhooks_Delete_DescriptionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort ”${i?.name}”? Det går inte att ångra.`)
};

export const webhooks_delete_failed = /** @type {(inputs: Webhooks_Delete_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort webhook.`)
};

export const webhooks_delete_many_failed = /** @type {(inputs: Webhooks_Delete_Many_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ta bort webhooks.`)
};

export const webhooks_delete_many_title = /** @type {(inputs: Webhooks_Delete_Many_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort webhooks`)
};

export const webhooks_delete_many_with_history = /** @type {(inputs: Webhooks_Delete_Many_With_HistoryInputs) => LocalizedString} */ (i) => {const countPlural = registry.plural("sv", i?.count, {});
	if (countPlural === "one") return /** @type {LocalizedString} */ (`Radera ${i?.count} webhook och deras leveranshistorik? Det går inte att ångra.`);
	return /** @type {LocalizedString} */ (`Radera ${i?.count} webhooks och deras leveranshistorik? Det går inte att ångra.`)
	
};

export const webhooks_delete_named = /** @type {(inputs: Webhooks_Delete_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Radera ${i?.name}`)
};

export const webhooks_delete_title = /** @type {(inputs: Webhooks_Delete_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort webhook`)
};

export const webhooks_delete_used_kept = /** @type {(inputs: Webhooks_Delete_Used_KeptInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vissa webhooks används av automatiseringar och behölls.`)
};

export const webhooks_delete_with_history = /** @type {(inputs: Webhooks_Delete_With_HistoryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ta bort "${i?.name}" och dess leveranshistorik? Det går inte att ångra.`)
};

export const webhooks_detail_fallback = /** @type {(inputs: Webhooks_Detail_FallbackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook`)
};

export const webhooks_disable_named = /** @type {(inputs: Webhooks_Disable_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Inaktivera ${i?.name}`)
};

export const webhooks_disabled = /** @type {(inputs: Webhooks_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverad`)
};

export const webhooks_done = /** @type {(inputs: Webhooks_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klar`)
};

export const webhooks_duration = /** @type {(inputs: Webhooks_DurationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Längd`)
};

export const webhooks_edit_named = /** @type {(inputs: Webhooks_Edit_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Redigera ${i?.name}`)
};

export const webhooks_empty = /** @type {(inputs: Webhooks_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga webhooks`)
};

export const webhooks_enable_named = /** @type {(inputs: Webhooks_Enable_NamedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aktivera ${i?.name}`)
};

export const webhooks_enabled = /** @type {(inputs: Webhooks_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverad`)
};

export const webhooks_filter_status = /** @type {(inputs: Webhooks_Filter_StatusInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Status`)
};

export const webhooks_filter_usage = /** @type {(inputs: Webhooks_Filter_UsageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användande`)
};

export const webhooks_headers = /** @type {(inputs: Webhooks_HeadersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rubriker`)
};

export const webhooks_latest_count = /** @type {(inputs: Webhooks_Latest_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senaste ${i?.count}`)
};

export const webhooks_name = /** @type {(inputs: Webhooks_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook-namn`)
};

export const webhooks_no_automations = /** @type {(inputs: Webhooks_No_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga automatiseringar använder denna webhook.`)
};

export const webhooks_no_content_type = /** @type {(inputs: Webhooks_No_Content_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen innehållstyp`)
};

export const webhooks_no_match = /** @type {(inputs: Webhooks_No_MatchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga webhooks matchar dina filter.`)
};

export const webhooks_no_requests = /** @type {(inputs: Webhooks_No_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga anrop`)
};

export const webhooks_not_found = /** @type {(inputs: Webhooks_Not_FoundInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook hittades inte.`)
};

export const webhooks_outcome_accepted = /** @type {(inputs: Webhooks_Outcome_AcceptedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Godkänd`)
};

export const webhooks_outcome_disabled = /** @type {(inputs: Webhooks_Outcome_DisabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inaktiverad`)
};

export const webhooks_outcome_invalid_json = /** @type {(inputs: Webhooks_Outcome_Invalid_JsonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ogiltig JSON`)
};

export const webhooks_outcome_rate_limited = /** @type {(inputs: Webhooks_Outcome_Rate_LimitedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Begränsad`)
};

export const webhooks_outcome_too_large = /** @type {(inputs: Webhooks_Outcome_Too_LargeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`För stor`)
};

export const webhooks_outcome_unknown = /** @type {(inputs: Webhooks_Outcome_UnknownInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Okänd (${i?.outcome})`)
};

export const webhooks_query_keys = /** @type {(inputs: Webhooks_Query_KeysInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Frågeparametrar`)
};

export const webhooks_received = /** @type {(inputs: Webhooks_ReceivedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mottagen`)
};

export const webhooks_recent_requests = /** @type {(inputs: Webhooks_Recent_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste förfrågningar`)
};

export const webhooks_request_body = /** @type {(inputs: Webhooks_Request_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förfrågningsinnehåll`)
};

export const webhooks_request_id = /** @type {(inputs: Webhooks_Request_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förfrågnings-ID`)
};

export const webhooks_requests = /** @type {(inputs: Webhooks_RequestsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Förfrågningar`)
};

export const webhooks_result = /** @type {(inputs: Webhooks_ResultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Resultat`)
};

export const webhooks_rotate_description = /** @type {(inputs: Webhooks_Rotate_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Den nuvarande URL slutar fungera omedelbart. Ersättningen visas en gång.`)
};

export const webhooks_rotate_failed = /** @type {(inputs: Webhooks_Rotate_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte rotera webhook URL.`)
};

export const webhooks_rotate_short = /** @type {(inputs: Webhooks_Rotate_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rotera`)
};

export const webhooks_rotate_title = /** @type {(inputs: Webhooks_Rotate_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rotera webbkroken URL`)
};

export const webhooks_rotate_url = /** @type {(inputs: Webhooks_Rotate_UrlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rotera URL`)
};

export const webhooks_save_failed = /** @type {(inputs: Webhooks_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara webbhooken.`)
};

export const webhooks_search = /** @type {(inputs: Webhooks_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland webhooks…`)
};

export const webhooks_search_automations = /** @type {(inputs: Webhooks_Search_AutomationsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök bland automatiseringar…`)
};

export const webhooks_size = /** @type {(inputs: Webhooks_SizeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Storlek`)
};

export const webhooks_source_ip = /** @type {(inputs: Webhooks_Source_IpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Käll-IP`)
};

export const webhooks_title = /** @type {(inputs: Webhooks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhooks`)
};

export const webhooks_unused = /** @type {(inputs: Webhooks_UnusedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oanvänd`)
};

export const webhooks_update_failed = /** @type {(inputs: Webhooks_Update_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera webhook.`)
};

export const webhooks_url_once = /** @type {(inputs: Webhooks_Url_OnceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`URL:en visas bara en gång. Kopiera och spara den i tjänsten som ska anropa webhooken innan du stänger.`)
};

export const webhooks_url_title = /** @type {(inputs: Webhooks_Url_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webhook-URL`)
};

export const webhooks_used = /** @type {(inputs: Webhooks_UsedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Begagnad`)
};

export const webhooks_used_by = /** @type {(inputs: Webhooks_Used_ByInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Används av`)
};

export const webhooks_used_by_automation = /** @type {(inputs: Webhooks_Used_By_AutomationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Används av en automatisering`)
};

export const webhooks_user_agent = /** @type {(inputs: Webhooks_User_AgentInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användaragent`)
};

export const webhooks_validation_name = /** @type {(inputs: Webhooks_Validation_NameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange ett namn`)
};

export const webhooks_validation_request_count = /** @type {(inputs: Webhooks_Validation_Request_CountInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd minst 1 begäran`)
};

export const webhooks_validation_window = /** @type {(inputs: Webhooks_Validation_WindowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd minst 1 millisekund`)
};

export const webhooks_view_body = /** @type {(inputs: Webhooks_View_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa texten i begäran`)
};

export const webhooks_window_ms = /** @type {(inputs: Webhooks_Window_MsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fönster (ms)`)
};

export const zigbee_adapter = /** @type {(inputs: Zigbee_AdapterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adapter`)
};

export const zigbee_address_vendor = /** @type {(inputs: Zigbee_Address_VendorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adressleverantör`)
};

export const zigbee_battery_type = /** @type {(inputs: Zigbee_Battery_TypeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Batterityp`)
};

export const zigbee_broker_address = /** @type {(inputs: Zigbee_Broker_AddressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Broker-adress`)
};

export const zigbee_broker_ip = /** @type {(inputs: Zigbee_Broker_IpInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Hive ansluter till ${i?.address}.`)
};

export const zigbee_broker_no_response = /** @type {(inputs: Zigbee_Broker_No_ResponseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inget svar. Kontrollera mäklarens adress.`)
};

export const zigbee_brokers_empty = /** @type {(inputs: Zigbee_Brokers_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga MQTT-mäklare hittades. Ange adressen manuellt.`)
};

export const zigbee_brokers_unavailable = /** @type {(inputs: Zigbee_Brokers_UnavailableInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Automatisk sökning är inte tillgänglig. Ange mäklarens adress manuellt.`)
};

export const zigbee_channel = /** @type {(inputs: Zigbee_ChannelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kanal`)
};

export const zigbee_command_traffic = /** @type {(inputs: Zigbee_Command_TrafficInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommandotrafik`)
};

export const zigbee_command_traffic_about = /** @type {(inputs: Zigbee_Command_Traffic_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om kommandotrafik`)
};

export const zigbee_command_traffic_help = /** @type {(inputs: Zigbee_Command_Traffic_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Interaktivt arbete omfattar kontroller, automatiseringar och aktivering av scener. Kontinuerligt arbete håller scener i rörelse och ger företräde åt väntande interaktivt arbete.`)
};

export const zigbee_commit = /** @type {(inputs: Zigbee_CommitInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Begå`)
};

export const zigbee_config_save_failed = /** @type {(inputs: Zigbee_Config_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara Zigbee2MQTT-konfigurationen.`)
};

export const zigbee_connect_step_availability = /** @type {(inputs: Zigbee_Connect_Step_AvailabilityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktivera tillgänglighet för enheter i Zigbee2MQTT. Aktivera sedan integrationen i Hive och spara.`)
};

export const zigbee_connect_step_broker = /** @type {(inputs: Zigbee_Connect_Step_BrokerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange adress och port för den MQTT-broker som Zigbee2MQTT använder.`)
};

export const zigbee_connect_step_registry = /** @type {(inputs: Zigbee_Connect_Step_RegistryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd zigbee2mqtt som basämne i Zigbee2MQTT så att Hive kan hitta dina enheter.`)
};

export const zigbee_continuous_rate = /** @type {(inputs: Zigbee_Continuous_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontinuerliga kommandon per sekund`)
};

export const zigbee_continuous_rate_about = /** @type {(inputs: Zigbee_Continuous_Rate_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om kontinuerlig kommandohastighet`)
};

export const zigbee_continuous_rate_help = /** @type {(inputs: Zigbee_Continuous_Rate_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bakgrundsuppdateringar som håller rörliga scener i rörelse. De ger efter medan interaktiva kommandon väntar.`)
};

export const zigbee_converters = /** @type {(inputs: Zigbee_ConvertersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Omvandlare`)
};

export const zigbee_coordinator = /** @type {(inputs: Zigbee_CoordinatorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Samordnare`)
};

export const zigbee_date_code = /** @type {(inputs: Zigbee_Date_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Datumkod`)
};

export const zigbee_definition = /** @type {(inputs: Zigbee_DefinitionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Definition`)
};

export const zigbee_description = /** @type {(inputs: Zigbee_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Beskrivning`)
};

export const zigbee_device = /** @type {(inputs: Zigbee_DeviceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enhet`)
};

export const zigbee_extended_pan_id = /** @type {(inputs: Zigbee_Extended_Pan_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utökat PAN ID`)
};

export const zigbee_find_brokers = /** @type {(inputs: Zigbee_Find_BrokersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hitta MQTT-servrar`)
};

export const zigbee_firmware = /** @type {(inputs: Zigbee_FirmwareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Firmware`)
};

export const zigbee_frontend_url = /** @type {(inputs: Zigbee_Frontend_UrlInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`URL till Zigbee2MQTT-gränssnittet`)
};

export const zigbee_frontend_url_help = /** @type {(inputs: Zigbee_Frontend_Url_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Valfri. Används för länkar till Zigbee2MQTT.`)
};

export const zigbee_frontend_url_invalid = /** @type {(inputs: Zigbee_Frontend_Url_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ange en giltig HTTP eller HTTPS URL.`)
};

export const zigbee_frontend_url_restricted = /** @type {(inputs: Zigbee_Frontend_Url_RestrictedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använd en HTTP eller HTTPS URL utan inloggningsuppgifter, fråga eller fragment.`)
};

export const zigbee_ieee_address = /** @type {(inputs: Zigbee_Ieee_AddressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IEEE-adress`)
};

export const zigbee_integration = /** @type {(inputs: Zigbee_IntegrationInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Integration`)
};

export const zigbee_interactive_rate = /** @type {(inputs: Zigbee_Interactive_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Interaktiva kommandon per sekund`)
};

export const zigbee_interactive_rate_about = /** @type {(inputs: Zigbee_Interactive_Rate_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om interaktiv kommandohastighet`)
};

export const zigbee_interactive_rate_help = /** @type {(inputs: Zigbee_Interactive_Rate_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommandon från kontroller, automatiseringar och aktivering av scener. De prioriteras framför kontinuerliga uppdateringar.`)
};

export const zigbee_interview = /** @type {(inputs: Zigbee_InterviewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Intervju`)
};

export const zigbee_last_scanned = /** @type {(inputs: Zigbee_Last_ScannedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senast skannat ${i?.time}`)
};

export const zigbee_manufacturer = /** @type {(inputs: Zigbee_ManufacturerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tillverkare`)
};

export const zigbee_model = /** @type {(inputs: Zigbee_ModelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modell`)
};

export const zigbee_model_id = /** @type {(inputs: Zigbee_Model_IdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modell-ID`)
};

export const zigbee_mqtt_topic = /** @type {(inputs: Zigbee_Mqtt_TopicInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MQTT-ämne`)
};

export const zigbee_network = /** @type {(inputs: Zigbee_NetworkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nätverk`)
};

export const zigbee_network_address = /** @type {(inputs: Zigbee_Network_AddressInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nätverksadress`)
};

export const zigbee_network_role = /** @type {(inputs: Zigbee_Network_RoleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nätverksroll`)
};

export const zigbee_never_scanned = /** @type {(inputs: Zigbee_Never_ScannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aldrig skannat`)
};

export const zigbee_optional = /** @type {(inputs: Zigbee_OptionalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Valfri`)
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
	return /** @type {LocalizedString} */ (`PAN ID`)
};

export const zigbee_password = /** @type {(inputs: Zigbee_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenord`)
};

export const zigbee_password_keep = /** @type {(inputs: Zigbee_Password_KeepInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenord sparat. Lämna tomt för att behålla det`)
};

export const zigbee_plain_credentials = /** @type {(inputs: Zigbee_Plain_CredentialsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inloggningsuppgifterna skickas okrypterade.`)
};

export const zigbee_power_source = /** @type {(inputs: Zigbee_Power_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Strömkälla`)
};

export const zigbee_rate_continuous_invalid = /** @type {(inputs: Zigbee_Rate_Continuous_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontinuerlig hastighet måste vara mellan 1 och 10 kommandon per sekund.`)
};

export const zigbee_rate_interactive_invalid = /** @type {(inputs: Zigbee_Rate_Interactive_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Interaktiv hastighet måste vara mellan 1 och 50 kommandon per sekund.`)
};

export const zigbee_rate_order_invalid = /** @type {(inputs: Zigbee_Rate_Order_InvalidInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kontinuerlig hastighet kan inte överstiga den interaktiva hastigheten.`)
};

export const zigbee_reconnect_help = /** @type {(inputs: Zigbee_Reconnect_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om du ändrar anslutningen eller skanningsschemat ansluter Hive till brokern på nytt. Ändringar av kommandohastigheten gäller direkt, utan att enhetsprenumerationerna avbryts.`)
};

export const zigbee_runs_daily_at = /** @type {(inputs: Zigbee_Runs_Daily_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Körs dagligen kl.`)
};

export const zigbee_scan_again = /** @type {(inputs: Zigbee_Scan_AgainInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök igen`)
};

export const zigbee_scan_complete = /** @type {(inputs: Zigbee_Scan_CompleteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nätverksgenomsökning slutförd`)
};

export const zigbee_scan_hour = /** @type {(inputs: Zigbee_Scan_HourInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skanna timme`)
};

export const zigbee_scan_minute = /** @type {(inputs: Zigbee_Scan_MinuteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skanna minut`)
};

export const zigbee_scan_network = /** @type {(inputs: Zigbee_Scan_NetworkInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skanna nätverket`)
};

export const zigbee_scan_start_failed = /** @type {(inputs: Zigbee_Scan_Start_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte starta nätverksskanningen.`)
};

export const zigbee_scanning = /** @type {(inputs: Zigbee_ScanningInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Söker efter ${i?.duration} – tar vanligtvis några minuter`)
};

export const zigbee_scheduled_scan = /** @type {(inputs: Zigbee_Scheduled_ScanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schemalagd skanning`)
};

export const zigbee_searching = /** @type {(inputs: Zigbee_SearchingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Söker i Hive-serverns nätverk…`)
};

export const zigbee_secure_credentials = /** @type {(inputs: Zigbee_Secure_CredentialsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`TLS krypterar dina inloggningsuppgifter och meddelanden.`)
};

export const zigbee_software_build = /** @type {(inputs: Zigbee_Software_BuildInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Firmwareversion`)
};

export const zigbee_support = /** @type {(inputs: Zigbee_SupportInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stöd`)
};

export const zigbee_topology = /** @type {(inputs: Zigbee_TopologyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nätverkstopologi`)
};

export const zigbee_topology_about = /** @type {(inputs: Zigbee_Topology_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om nätverkstopologi`)
};

export const zigbee_topology_help = /** @type {(inputs: Zigbee_Topology_HelpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En skanning kartlägger vilka enheter som reläer för vilka, visas som kartans anslutningsvy. Det tar några minuter och saktar ner Zigbee-nätverket medan det körs.`)
};

export const zigbee_transport = /** @type {(inputs: Zigbee_TransportInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Transport`)
};

export const zigbee_transport_tcp = /** @type {(inputs: Zigbee_Transport_TcpInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MQTT (TCP)`)
};

export const zigbee_transport_tls = /** @type {(inputs: Zigbee_Transport_TlsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MQTT över TLS`)
};

export const zigbee_transport_ws = /** @type {(inputs: Zigbee_Transport_WsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`WebSocket (WS)`)
};

export const zigbee_transport_wss = /** @type {(inputs: Zigbee_Transport_WssInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Säker WebSocket (WSS)`)
};

export const zigbee_unknown_version = /** @type {(inputs: Zigbee_Unknown_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Okänd version`)
};

export const zigbee_username = /** @type {(inputs: Zigbee_UsernameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användarnamn`)
};

export const zigbee_vendor = /** @type {(inputs: Zigbee_VendorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Leverantör`)
};
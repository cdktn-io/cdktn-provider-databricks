/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface NotificationDestinationConfig extends cdktn.TerraformMetaArguments {
  /**
  * Increment to apply a change to the write-only `*_wo` config fields.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#config_wo_version NotificationDestination#config_wo_version}
  */
  readonly configWoVersion?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#destination_type NotificationDestination#destination_type}
  */
  readonly destinationType?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#display_name NotificationDestination#display_name}
  */
  readonly displayName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#id NotificationDestination#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * config block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#config NotificationDestination#config}
  */
  readonly config?: NotificationDestinationConfigA;
  /**
  * provider_config block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#provider_config NotificationDestination#provider_config}
  */
  readonly providerConfig?: NotificationDestinationProviderConfig;
}
export interface NotificationDestinationConfigAsanaRuleTrigger {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#anchor_task_gid NotificationDestination#anchor_task_gid}
  */
  readonly anchorTaskGid?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#rule_trigger_gid NotificationDestination#rule_trigger_gid}
  */
  readonly ruleTriggerGid?: string;
}

export function notificationDestinationConfigAsanaRuleTriggerToTerraform(struct?: NotificationDestinationConfigAsanaRuleTriggerOutputReference | NotificationDestinationConfigAsanaRuleTrigger): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    anchor_task_gid: cdktn.stringToTerraform(struct!.anchorTaskGid),
    rule_trigger_gid: cdktn.stringToTerraform(struct!.ruleTriggerGid),
  }
}


export function notificationDestinationConfigAsanaRuleTriggerToHclTerraform(struct?: NotificationDestinationConfigAsanaRuleTriggerOutputReference | NotificationDestinationConfigAsanaRuleTrigger): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    anchor_task_gid: {
      value: cdktn.stringToHclTerraform(struct!.anchorTaskGid),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    rule_trigger_gid: {
      value: cdktn.stringToHclTerraform(struct!.ruleTriggerGid),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigAsanaRuleTriggerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigAsanaRuleTrigger | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._anchorTaskGid !== undefined) {
      hasAnyValues = true;
      internalValueResult.anchorTaskGid = this._anchorTaskGid;
    }
    if (this._ruleTriggerGid !== undefined) {
      hasAnyValues = true;
      internalValueResult.ruleTriggerGid = this._ruleTriggerGid;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigAsanaRuleTrigger | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._anchorTaskGid = undefined;
      this._ruleTriggerGid = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._anchorTaskGid = value.anchorTaskGid;
      this._ruleTriggerGid = value.ruleTriggerGid;
    }
  }

  // anchor_task_gid - computed: false, optional: true, required: false
  private _anchorTaskGid?: string; 
  public get anchorTaskGid() {
    return this.getStringAttribute('anchor_task_gid');
  }
  public set anchorTaskGid(value: string) {
    this._anchorTaskGid = value;
  }
  public resetAnchorTaskGid() {
    this._anchorTaskGid = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get anchorTaskGidInput() {
    return this._anchorTaskGid;
  }

  // rule_trigger_gid - computed: false, optional: true, required: false
  private _ruleTriggerGid?: string; 
  public get ruleTriggerGid() {
    return this.getStringAttribute('rule_trigger_gid');
  }
  public set ruleTriggerGid(value: string) {
    this._ruleTriggerGid = value;
  }
  public resetRuleTriggerGid() {
    this._ruleTriggerGid = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ruleTriggerGidInput() {
    return this._ruleTriggerGid;
  }
}
export interface NotificationDestinationConfigAsanaTaskCreation {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#project_gid NotificationDestination#project_gid}
  */
  readonly projectGid?: string;
}

export function notificationDestinationConfigAsanaTaskCreationToTerraform(struct?: NotificationDestinationConfigAsanaTaskCreationOutputReference | NotificationDestinationConfigAsanaTaskCreation): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    project_gid: cdktn.stringToTerraform(struct!.projectGid),
  }
}


export function notificationDestinationConfigAsanaTaskCreationToHclTerraform(struct?: NotificationDestinationConfigAsanaTaskCreationOutputReference | NotificationDestinationConfigAsanaTaskCreation): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    project_gid: {
      value: cdktn.stringToHclTerraform(struct!.projectGid),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigAsanaTaskCreationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigAsanaTaskCreation | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._projectGid !== undefined) {
      hasAnyValues = true;
      internalValueResult.projectGid = this._projectGid;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigAsanaTaskCreation | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._projectGid = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._projectGid = value.projectGid;
    }
  }

  // project_gid - computed: false, optional: true, required: false
  private _projectGid?: string; 
  public get projectGid() {
    return this.getStringAttribute('project_gid');
  }
  public set projectGid(value: string) {
    this._projectGid = value;
  }
  public resetProjectGid() {
    this._projectGid = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get projectGidInput() {
    return this._projectGid;
  }
}
export interface NotificationDestinationConfigAsana {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#personal_access_token NotificationDestination#personal_access_token}
  */
  readonly personalAccessToken?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#personal_access_token_set NotificationDestination#personal_access_token_set}
  */
  readonly personalAccessTokenSet?: boolean | cdktn.IResolvable;
  /**
  * rule_trigger block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#rule_trigger NotificationDestination#rule_trigger}
  */
  readonly ruleTrigger?: NotificationDestinationConfigAsanaRuleTrigger;
  /**
  * task_creation block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#task_creation NotificationDestination#task_creation}
  */
  readonly taskCreation?: NotificationDestinationConfigAsanaTaskCreation;
}

export function notificationDestinationConfigAsanaToTerraform(struct?: NotificationDestinationConfigAsanaOutputReference | NotificationDestinationConfigAsana): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    personal_access_token: cdktn.stringToTerraform(struct!.personalAccessToken),
    personal_access_token_set: cdktn.booleanToTerraform(struct!.personalAccessTokenSet),
    rule_trigger: notificationDestinationConfigAsanaRuleTriggerToTerraform(struct!.ruleTrigger),
    task_creation: notificationDestinationConfigAsanaTaskCreationToTerraform(struct!.taskCreation),
  }
}


export function notificationDestinationConfigAsanaToHclTerraform(struct?: NotificationDestinationConfigAsanaOutputReference | NotificationDestinationConfigAsana): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    personal_access_token: {
      value: cdktn.stringToHclTerraform(struct!.personalAccessToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    personal_access_token_set: {
      value: cdktn.booleanToHclTerraform(struct!.personalAccessTokenSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    rule_trigger: {
      value: notificationDestinationConfigAsanaRuleTriggerToHclTerraform(struct!.ruleTrigger),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigAsanaRuleTriggerList",
    },
    task_creation: {
      value: notificationDestinationConfigAsanaTaskCreationToHclTerraform(struct!.taskCreation),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigAsanaTaskCreationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigAsanaOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigAsana | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._personalAccessToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.personalAccessToken = this._personalAccessToken;
    }
    if (this._personalAccessTokenSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.personalAccessTokenSet = this._personalAccessTokenSet;
    }
    if (this._ruleTrigger?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.ruleTrigger = this._ruleTrigger?.internalValue;
    }
    if (this._taskCreation?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.taskCreation = this._taskCreation?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigAsana | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._personalAccessToken = undefined;
      this._personalAccessTokenSet = undefined;
      this._ruleTrigger.internalValue = undefined;
      this._taskCreation.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._personalAccessToken = value.personalAccessToken;
      this._personalAccessTokenSet = value.personalAccessTokenSet;
      this._ruleTrigger.internalValue = value.ruleTrigger;
      this._taskCreation.internalValue = value.taskCreation;
    }
  }

  // personal_access_token - computed: false, optional: true, required: false
  private _personalAccessToken?: string; 
  public get personalAccessToken() {
    return this.getStringAttribute('personal_access_token');
  }
  public set personalAccessToken(value: string) {
    this._personalAccessToken = value;
  }
  public resetPersonalAccessToken() {
    this._personalAccessToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get personalAccessTokenInput() {
    return this._personalAccessToken;
  }

  // personal_access_token_set - computed: false, optional: true, required: false
  private _personalAccessTokenSet?: boolean | cdktn.IResolvable; 
  public get personalAccessTokenSet() {
    return this.getBooleanAttribute('personal_access_token_set');
  }
  public set personalAccessTokenSet(value: boolean | cdktn.IResolvable) {
    this._personalAccessTokenSet = value;
  }
  public resetPersonalAccessTokenSet() {
    this._personalAccessTokenSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get personalAccessTokenSetInput() {
    return this._personalAccessTokenSet;
  }

  // rule_trigger - computed: false, optional: true, required: false
  private _ruleTrigger = new NotificationDestinationConfigAsanaRuleTriggerOutputReference(this, "rule_trigger");
  public get ruleTrigger() {
    return this._ruleTrigger;
  }
  public putRuleTrigger(value: NotificationDestinationConfigAsanaRuleTrigger) {
    this._ruleTrigger.internalValue = value;
  }
  public resetRuleTrigger() {
    this._ruleTrigger.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ruleTriggerInput() {
    return this._ruleTrigger.internalValue;
  }

  // task_creation - computed: false, optional: true, required: false
  private _taskCreation = new NotificationDestinationConfigAsanaTaskCreationOutputReference(this, "task_creation");
  public get taskCreation() {
    return this._taskCreation;
  }
  public putTaskCreation(value: NotificationDestinationConfigAsanaTaskCreation) {
    this._taskCreation.internalValue = value;
  }
  public resetTaskCreation() {
    this._taskCreation.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get taskCreationInput() {
    return this._taskCreation.internalValue;
  }
}
export interface NotificationDestinationConfigDatabricksAppSlack {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_id NotificationDestination#channel_id}
  */
  readonly channelId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_id_set NotificationDestination#channel_id_set}
  */
  readonly channelIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#team_id NotificationDestination#team_id}
  */
  readonly teamId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#team_id_set NotificationDestination#team_id_set}
  */
  readonly teamIdSet?: boolean | cdktn.IResolvable;
}

export function notificationDestinationConfigDatabricksAppSlackToTerraform(struct?: NotificationDestinationConfigDatabricksAppSlackOutputReference | NotificationDestinationConfigDatabricksAppSlack): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    channel_id: cdktn.stringToTerraform(struct!.channelId),
    channel_id_set: cdktn.booleanToTerraform(struct!.channelIdSet),
    team_id: cdktn.stringToTerraform(struct!.teamId),
    team_id_set: cdktn.booleanToTerraform(struct!.teamIdSet),
  }
}


export function notificationDestinationConfigDatabricksAppSlackToHclTerraform(struct?: NotificationDestinationConfigDatabricksAppSlackOutputReference | NotificationDestinationConfigDatabricksAppSlack): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    channel_id: {
      value: cdktn.stringToHclTerraform(struct!.channelId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    channel_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.channelIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    team_id: {
      value: cdktn.stringToHclTerraform(struct!.teamId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    team_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.teamIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigDatabricksAppSlackOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigDatabricksAppSlack | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._channelId !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelId = this._channelId;
    }
    if (this._channelIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelIdSet = this._channelIdSet;
    }
    if (this._teamId !== undefined) {
      hasAnyValues = true;
      internalValueResult.teamId = this._teamId;
    }
    if (this._teamIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.teamIdSet = this._teamIdSet;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigDatabricksAppSlack | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._channelId = undefined;
      this._channelIdSet = undefined;
      this._teamId = undefined;
      this._teamIdSet = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._channelId = value.channelId;
      this._channelIdSet = value.channelIdSet;
      this._teamId = value.teamId;
      this._teamIdSet = value.teamIdSet;
    }
  }

  // channel_id - computed: false, optional: true, required: false
  private _channelId?: string; 
  public get channelId() {
    return this.getStringAttribute('channel_id');
  }
  public set channelId(value: string) {
    this._channelId = value;
  }
  public resetChannelId() {
    this._channelId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelIdInput() {
    return this._channelId;
  }

  // channel_id_set - computed: true, optional: true, required: false
  private _channelIdSet?: boolean | cdktn.IResolvable; 
  public get channelIdSet() {
    return this.getBooleanAttribute('channel_id_set');
  }
  public set channelIdSet(value: boolean | cdktn.IResolvable) {
    this._channelIdSet = value;
  }
  public resetChannelIdSet() {
    this._channelIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelIdSetInput() {
    return this._channelIdSet;
  }

  // team_id - computed: false, optional: true, required: false
  private _teamId?: string; 
  public get teamId() {
    return this.getStringAttribute('team_id');
  }
  public set teamId(value: string) {
    this._teamId = value;
  }
  public resetTeamId() {
    this._teamId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get teamIdInput() {
    return this._teamId;
  }

  // team_id_set - computed: true, optional: true, required: false
  private _teamIdSet?: boolean | cdktn.IResolvable; 
  public get teamIdSet() {
    return this.getBooleanAttribute('team_id_set');
  }
  public set teamIdSet(value: boolean | cdktn.IResolvable) {
    this._teamIdSet = value;
  }
  public resetTeamIdSet() {
    this._teamIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get teamIdSetInput() {
    return this._teamIdSet;
  }
}
export interface NotificationDestinationConfigDatabricksAppTeams {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_id NotificationDestination#channel_id}
  */
  readonly channelId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_id_set NotificationDestination#channel_id_set}
  */
  readonly channelIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#team_id NotificationDestination#team_id}
  */
  readonly teamId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#team_id_set NotificationDestination#team_id_set}
  */
  readonly teamIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#tenant_id NotificationDestination#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#tenant_id_set NotificationDestination#tenant_id_set}
  */
  readonly tenantIdSet?: boolean | cdktn.IResolvable;
}

export function notificationDestinationConfigDatabricksAppTeamsToTerraform(struct?: NotificationDestinationConfigDatabricksAppTeamsOutputReference | NotificationDestinationConfigDatabricksAppTeams): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    channel_id: cdktn.stringToTerraform(struct!.channelId),
    channel_id_set: cdktn.booleanToTerraform(struct!.channelIdSet),
    team_id: cdktn.stringToTerraform(struct!.teamId),
    team_id_set: cdktn.booleanToTerraform(struct!.teamIdSet),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    tenant_id_set: cdktn.booleanToTerraform(struct!.tenantIdSet),
  }
}


export function notificationDestinationConfigDatabricksAppTeamsToHclTerraform(struct?: NotificationDestinationConfigDatabricksAppTeamsOutputReference | NotificationDestinationConfigDatabricksAppTeams): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    channel_id: {
      value: cdktn.stringToHclTerraform(struct!.channelId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    channel_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.channelIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    team_id: {
      value: cdktn.stringToHclTerraform(struct!.teamId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    team_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.teamIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.tenantIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigDatabricksAppTeamsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigDatabricksAppTeams | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._channelId !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelId = this._channelId;
    }
    if (this._channelIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelIdSet = this._channelIdSet;
    }
    if (this._teamId !== undefined) {
      hasAnyValues = true;
      internalValueResult.teamId = this._teamId;
    }
    if (this._teamIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.teamIdSet = this._teamIdSet;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._tenantIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantIdSet = this._tenantIdSet;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigDatabricksAppTeams | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._channelId = undefined;
      this._channelIdSet = undefined;
      this._teamId = undefined;
      this._teamIdSet = undefined;
      this._tenantId = undefined;
      this._tenantIdSet = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._channelId = value.channelId;
      this._channelIdSet = value.channelIdSet;
      this._teamId = value.teamId;
      this._teamIdSet = value.teamIdSet;
      this._tenantId = value.tenantId;
      this._tenantIdSet = value.tenantIdSet;
    }
  }

  // channel_id - computed: false, optional: true, required: false
  private _channelId?: string; 
  public get channelId() {
    return this.getStringAttribute('channel_id');
  }
  public set channelId(value: string) {
    this._channelId = value;
  }
  public resetChannelId() {
    this._channelId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelIdInput() {
    return this._channelId;
  }

  // channel_id_set - computed: true, optional: true, required: false
  private _channelIdSet?: boolean | cdktn.IResolvable; 
  public get channelIdSet() {
    return this.getBooleanAttribute('channel_id_set');
  }
  public set channelIdSet(value: boolean | cdktn.IResolvable) {
    this._channelIdSet = value;
  }
  public resetChannelIdSet() {
    this._channelIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelIdSetInput() {
    return this._channelIdSet;
  }

  // team_id - computed: false, optional: true, required: false
  private _teamId?: string; 
  public get teamId() {
    return this.getStringAttribute('team_id');
  }
  public set teamId(value: string) {
    this._teamId = value;
  }
  public resetTeamId() {
    this._teamId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get teamIdInput() {
    return this._teamId;
  }

  // team_id_set - computed: true, optional: true, required: false
  private _teamIdSet?: boolean | cdktn.IResolvable; 
  public get teamIdSet() {
    return this.getBooleanAttribute('team_id_set');
  }
  public set teamIdSet(value: boolean | cdktn.IResolvable) {
    this._teamIdSet = value;
  }
  public resetTeamIdSet() {
    this._teamIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get teamIdSetInput() {
    return this._teamIdSet;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // tenant_id_set - computed: true, optional: true, required: false
  private _tenantIdSet?: boolean | cdktn.IResolvable; 
  public get tenantIdSet() {
    return this.getBooleanAttribute('tenant_id_set');
  }
  public set tenantIdSet(value: boolean | cdktn.IResolvable) {
    this._tenantIdSet = value;
  }
  public resetTenantIdSet() {
    this._tenantIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdSetInput() {
    return this._tenantIdSet;
  }
}
export interface NotificationDestinationConfigEmail {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#addresses NotificationDestination#addresses}
  */
  readonly addresses?: string[];
}

export function notificationDestinationConfigEmailToTerraform(struct?: NotificationDestinationConfigEmailOutputReference | NotificationDestinationConfigEmail): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    addresses: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.addresses),
  }
}


export function notificationDestinationConfigEmailToHclTerraform(struct?: NotificationDestinationConfigEmailOutputReference | NotificationDestinationConfigEmail): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    addresses: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.addresses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigEmailOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigEmail | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._addresses !== undefined) {
      hasAnyValues = true;
      internalValueResult.addresses = this._addresses;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigEmail | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._addresses = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._addresses = value.addresses;
    }
  }

  // addresses - computed: false, optional: true, required: false
  private _addresses?: string[]; 
  public get addresses() {
    return this.getListAttribute('addresses');
  }
  public set addresses(value: string[]) {
    this._addresses = value;
  }
  public resetAddresses() {
    this._addresses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get addressesInput() {
    return this._addresses;
  }
}
export interface NotificationDestinationConfigEventBridge {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#event_bus_arn NotificationDestination#event_bus_arn}
  */
  readonly eventBusArn?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#role_arn NotificationDestination#role_arn}
  */
  readonly roleArn?: string;
}

export function notificationDestinationConfigEventBridgeToTerraform(struct?: NotificationDestinationConfigEventBridgeOutputReference | NotificationDestinationConfigEventBridge): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    event_bus_arn: cdktn.stringToTerraform(struct!.eventBusArn),
    role_arn: cdktn.stringToTerraform(struct!.roleArn),
  }
}


export function notificationDestinationConfigEventBridgeToHclTerraform(struct?: NotificationDestinationConfigEventBridgeOutputReference | NotificationDestinationConfigEventBridge): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    event_bus_arn: {
      value: cdktn.stringToHclTerraform(struct!.eventBusArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    role_arn: {
      value: cdktn.stringToHclTerraform(struct!.roleArn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigEventBridgeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigEventBridge | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._eventBusArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventBusArn = this._eventBusArn;
    }
    if (this._roleArn !== undefined) {
      hasAnyValues = true;
      internalValueResult.roleArn = this._roleArn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigEventBridge | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._eventBusArn = undefined;
      this._roleArn = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._eventBusArn = value.eventBusArn;
      this._roleArn = value.roleArn;
    }
  }

  // event_bus_arn - computed: false, optional: true, required: false
  private _eventBusArn?: string; 
  public get eventBusArn() {
    return this.getStringAttribute('event_bus_arn');
  }
  public set eventBusArn(value: string) {
    this._eventBusArn = value;
  }
  public resetEventBusArn() {
    this._eventBusArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventBusArnInput() {
    return this._eventBusArn;
  }

  // role_arn - computed: false, optional: true, required: false
  private _roleArn?: string; 
  public get roleArn() {
    return this.getStringAttribute('role_arn');
  }
  public set roleArn(value: string) {
    this._roleArn = value;
  }
  public resetRoleArn() {
    this._roleArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get roleArnInput() {
    return this._roleArn;
  }
}
export interface NotificationDestinationConfigGenericWebhook {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#password NotificationDestination#password}
  */
  readonly password?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#password_set NotificationDestination#password_set}
  */
  readonly passwordSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#password_wo NotificationDestination#password_wo}
  */
  readonly passwordWo?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url NotificationDestination#url}
  */
  readonly url?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_set NotificationDestination#url_set}
  */
  readonly urlSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_wo NotificationDestination#url_wo}
  */
  readonly urlWo?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#username NotificationDestination#username}
  */
  readonly username?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#username_set NotificationDestination#username_set}
  */
  readonly usernameSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#username_wo NotificationDestination#username_wo}
  */
  readonly usernameWo?: string;
}

export function notificationDestinationConfigGenericWebhookToTerraform(struct?: NotificationDestinationConfigGenericWebhookOutputReference | NotificationDestinationConfigGenericWebhook): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password: cdktn.stringToTerraform(struct!.password),
    password_set: cdktn.booleanToTerraform(struct!.passwordSet),
    password_wo: cdktn.stringToTerraform(struct!.passwordWo),
    url: cdktn.stringToTerraform(struct!.url),
    url_set: cdktn.booleanToTerraform(struct!.urlSet),
    url_wo: cdktn.stringToTerraform(struct!.urlWo),
    username: cdktn.stringToTerraform(struct!.username),
    username_set: cdktn.booleanToTerraform(struct!.usernameSet),
    username_wo: cdktn.stringToTerraform(struct!.usernameWo),
  }
}


export function notificationDestinationConfigGenericWebhookToHclTerraform(struct?: NotificationDestinationConfigGenericWebhookOutputReference | NotificationDestinationConfigGenericWebhook): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password_set: {
      value: cdktn.booleanToHclTerraform(struct!.passwordSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    password_wo: {
      value: cdktn.stringToHclTerraform(struct!.passwordWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url_set: {
      value: cdktn.booleanToHclTerraform(struct!.urlSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    url_wo: {
      value: cdktn.stringToHclTerraform(struct!.urlWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username: {
      value: cdktn.stringToHclTerraform(struct!.username),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username_set: {
      value: cdktn.booleanToHclTerraform(struct!.usernameSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    username_wo: {
      value: cdktn.stringToHclTerraform(struct!.usernameWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigGenericWebhookOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigGenericWebhook | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._passwordSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.passwordSet = this._passwordSet;
    }
    if (this._passwordWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.passwordWo = this._passwordWo;
    }
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._urlSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlSet = this._urlSet;
    }
    if (this._urlWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlWo = this._urlWo;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    if (this._usernameSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.usernameSet = this._usernameSet;
    }
    if (this._usernameWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.usernameWo = this._usernameWo;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigGenericWebhook | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._password = undefined;
      this._passwordSet = undefined;
      this._passwordWo = undefined;
      this._url = undefined;
      this._urlSet = undefined;
      this._urlWo = undefined;
      this._username = undefined;
      this._usernameSet = undefined;
      this._usernameWo = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._password = value.password;
      this._passwordSet = value.passwordSet;
      this._passwordWo = value.passwordWo;
      this._url = value.url;
      this._urlSet = value.urlSet;
      this._urlWo = value.urlWo;
      this._username = value.username;
      this._usernameSet = value.usernameSet;
      this._usernameWo = value.usernameWo;
    }
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // password_set - computed: true, optional: true, required: false
  private _passwordSet?: boolean | cdktn.IResolvable; 
  public get passwordSet() {
    return this.getBooleanAttribute('password_set');
  }
  public set passwordSet(value: boolean | cdktn.IResolvable) {
    this._passwordSet = value;
  }
  public resetPasswordSet() {
    this._passwordSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordSetInput() {
    return this._passwordSet;
  }

  // password_wo - computed: false, optional: true, required: false
  private _passwordWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get passwordWo() {
    return this.getStringAttribute('password_wo');
  }
  public set passwordWo(value: string) {
    this._passwordWo = value;
  }
  public resetPasswordWo() {
    this._passwordWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordWoInput() {
    return this._passwordWo;
  }

  // url - computed: false, optional: true, required: false
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  public resetUrl() {
    this._url = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // url_set - computed: true, optional: true, required: false
  private _urlSet?: boolean | cdktn.IResolvable; 
  public get urlSet() {
    return this.getBooleanAttribute('url_set');
  }
  public set urlSet(value: boolean | cdktn.IResolvable) {
    this._urlSet = value;
  }
  public resetUrlSet() {
    this._urlSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlSetInput() {
    return this._urlSet;
  }

  // url_wo - computed: false, optional: true, required: false
  private _urlWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get urlWo() {
    return this.getStringAttribute('url_wo');
  }
  public set urlWo(value: string) {
    this._urlWo = value;
  }
  public resetUrlWo() {
    this._urlWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlWoInput() {
    return this._urlWo;
  }

  // username - computed: false, optional: true, required: false
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  public resetUsername() {
    this._username = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }

  // username_set - computed: true, optional: true, required: false
  private _usernameSet?: boolean | cdktn.IResolvable; 
  public get usernameSet() {
    return this.getBooleanAttribute('username_set');
  }
  public set usernameSet(value: boolean | cdktn.IResolvable) {
    this._usernameSet = value;
  }
  public resetUsernameSet() {
    this._usernameSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameSetInput() {
    return this._usernameSet;
  }

  // username_wo - computed: false, optional: true, required: false
  private _usernameWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get usernameWo() {
    return this.getStringAttribute('username_wo');
  }
  public set usernameWo(value: string) {
    this._usernameWo = value;
  }
  public resetUsernameWo() {
    this._usernameWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameWoInput() {
    return this._usernameWo;
  }
}
export interface NotificationDestinationConfigMicrosoftTeams {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#app_id NotificationDestination#app_id}
  */
  readonly appId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#app_id_set NotificationDestination#app_id_set}
  */
  readonly appIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#auth_secret NotificationDestination#auth_secret}
  */
  readonly authSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#auth_secret_set NotificationDestination#auth_secret_set}
  */
  readonly authSecretSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#auth_secret_wo NotificationDestination#auth_secret_wo}
  */
  readonly authSecretWo?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_url NotificationDestination#channel_url}
  */
  readonly channelUrl?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_url_set NotificationDestination#channel_url_set}
  */
  readonly channelUrlSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#tenant_id NotificationDestination#tenant_id}
  */
  readonly tenantId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#tenant_id_set NotificationDestination#tenant_id_set}
  */
  readonly tenantIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url NotificationDestination#url}
  */
  readonly url?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_set NotificationDestination#url_set}
  */
  readonly urlSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_wo NotificationDestination#url_wo}
  */
  readonly urlWo?: string;
}

export function notificationDestinationConfigMicrosoftTeamsToTerraform(struct?: NotificationDestinationConfigMicrosoftTeamsOutputReference | NotificationDestinationConfigMicrosoftTeams): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    app_id: cdktn.stringToTerraform(struct!.appId),
    app_id_set: cdktn.booleanToTerraform(struct!.appIdSet),
    auth_secret: cdktn.stringToTerraform(struct!.authSecret),
    auth_secret_set: cdktn.booleanToTerraform(struct!.authSecretSet),
    auth_secret_wo: cdktn.stringToTerraform(struct!.authSecretWo),
    channel_url: cdktn.stringToTerraform(struct!.channelUrl),
    channel_url_set: cdktn.booleanToTerraform(struct!.channelUrlSet),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    tenant_id_set: cdktn.booleanToTerraform(struct!.tenantIdSet),
    url: cdktn.stringToTerraform(struct!.url),
    url_set: cdktn.booleanToTerraform(struct!.urlSet),
    url_wo: cdktn.stringToTerraform(struct!.urlWo),
  }
}


export function notificationDestinationConfigMicrosoftTeamsToHclTerraform(struct?: NotificationDestinationConfigMicrosoftTeamsOutputReference | NotificationDestinationConfigMicrosoftTeams): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    app_id: {
      value: cdktn.stringToHclTerraform(struct!.appId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    app_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.appIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    auth_secret: {
      value: cdktn.stringToHclTerraform(struct!.authSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth_secret_set: {
      value: cdktn.booleanToHclTerraform(struct!.authSecretSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    auth_secret_wo: {
      value: cdktn.stringToHclTerraform(struct!.authSecretWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    channel_url: {
      value: cdktn.stringToHclTerraform(struct!.channelUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    channel_url_set: {
      value: cdktn.booleanToHclTerraform(struct!.channelUrlSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tenant_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.tenantIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url_set: {
      value: cdktn.booleanToHclTerraform(struct!.urlSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    url_wo: {
      value: cdktn.stringToHclTerraform(struct!.urlWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigMicrosoftTeamsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigMicrosoftTeams | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._appId !== undefined) {
      hasAnyValues = true;
      internalValueResult.appId = this._appId;
    }
    if (this._appIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.appIdSet = this._appIdSet;
    }
    if (this._authSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.authSecret = this._authSecret;
    }
    if (this._authSecretSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.authSecretSet = this._authSecretSet;
    }
    if (this._authSecretWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.authSecretWo = this._authSecretWo;
    }
    if (this._channelUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelUrl = this._channelUrl;
    }
    if (this._channelUrlSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelUrlSet = this._channelUrlSet;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    if (this._tenantIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantIdSet = this._tenantIdSet;
    }
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._urlSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlSet = this._urlSet;
    }
    if (this._urlWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlWo = this._urlWo;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigMicrosoftTeams | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._appId = undefined;
      this._appIdSet = undefined;
      this._authSecret = undefined;
      this._authSecretSet = undefined;
      this._authSecretWo = undefined;
      this._channelUrl = undefined;
      this._channelUrlSet = undefined;
      this._tenantId = undefined;
      this._tenantIdSet = undefined;
      this._url = undefined;
      this._urlSet = undefined;
      this._urlWo = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._appId = value.appId;
      this._appIdSet = value.appIdSet;
      this._authSecret = value.authSecret;
      this._authSecretSet = value.authSecretSet;
      this._authSecretWo = value.authSecretWo;
      this._channelUrl = value.channelUrl;
      this._channelUrlSet = value.channelUrlSet;
      this._tenantId = value.tenantId;
      this._tenantIdSet = value.tenantIdSet;
      this._url = value.url;
      this._urlSet = value.urlSet;
      this._urlWo = value.urlWo;
    }
  }

  // app_id - computed: false, optional: true, required: false
  private _appId?: string; 
  public get appId() {
    return this.getStringAttribute('app_id');
  }
  public set appId(value: string) {
    this._appId = value;
  }
  public resetAppId() {
    this._appId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get appIdInput() {
    return this._appId;
  }

  // app_id_set - computed: true, optional: true, required: false
  private _appIdSet?: boolean | cdktn.IResolvable; 
  public get appIdSet() {
    return this.getBooleanAttribute('app_id_set');
  }
  public set appIdSet(value: boolean | cdktn.IResolvable) {
    this._appIdSet = value;
  }
  public resetAppIdSet() {
    this._appIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get appIdSetInput() {
    return this._appIdSet;
  }

  // auth_secret - computed: false, optional: true, required: false
  private _authSecret?: string; 
  public get authSecret() {
    return this.getStringAttribute('auth_secret');
  }
  public set authSecret(value: string) {
    this._authSecret = value;
  }
  public resetAuthSecret() {
    this._authSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authSecretInput() {
    return this._authSecret;
  }

  // auth_secret_set - computed: true, optional: true, required: false
  private _authSecretSet?: boolean | cdktn.IResolvable; 
  public get authSecretSet() {
    return this.getBooleanAttribute('auth_secret_set');
  }
  public set authSecretSet(value: boolean | cdktn.IResolvable) {
    this._authSecretSet = value;
  }
  public resetAuthSecretSet() {
    this._authSecretSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authSecretSetInput() {
    return this._authSecretSet;
  }

  // auth_secret_wo - computed: false, optional: true, required: false
  private _authSecretWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get authSecretWo() {
    return this.getStringAttribute('auth_secret_wo');
  }
  public set authSecretWo(value: string) {
    this._authSecretWo = value;
  }
  public resetAuthSecretWo() {
    this._authSecretWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authSecretWoInput() {
    return this._authSecretWo;
  }

  // channel_url - computed: false, optional: true, required: false
  private _channelUrl?: string; 
  public get channelUrl() {
    return this.getStringAttribute('channel_url');
  }
  public set channelUrl(value: string) {
    this._channelUrl = value;
  }
  public resetChannelUrl() {
    this._channelUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelUrlInput() {
    return this._channelUrl;
  }

  // channel_url_set - computed: true, optional: true, required: false
  private _channelUrlSet?: boolean | cdktn.IResolvable; 
  public get channelUrlSet() {
    return this.getBooleanAttribute('channel_url_set');
  }
  public set channelUrlSet(value: boolean | cdktn.IResolvable) {
    this._channelUrlSet = value;
  }
  public resetChannelUrlSet() {
    this._channelUrlSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelUrlSetInput() {
    return this._channelUrlSet;
  }

  // tenant_id - computed: false, optional: true, required: false
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  public resetTenantId() {
    this._tenantId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }

  // tenant_id_set - computed: true, optional: true, required: false
  private _tenantIdSet?: boolean | cdktn.IResolvable; 
  public get tenantIdSet() {
    return this.getBooleanAttribute('tenant_id_set');
  }
  public set tenantIdSet(value: boolean | cdktn.IResolvable) {
    this._tenantIdSet = value;
  }
  public resetTenantIdSet() {
    this._tenantIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdSetInput() {
    return this._tenantIdSet;
  }

  // url - computed: false, optional: true, required: false
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  public resetUrl() {
    this._url = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // url_set - computed: true, optional: true, required: false
  private _urlSet?: boolean | cdktn.IResolvable; 
  public get urlSet() {
    return this.getBooleanAttribute('url_set');
  }
  public set urlSet(value: boolean | cdktn.IResolvable) {
    this._urlSet = value;
  }
  public resetUrlSet() {
    this._urlSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlSetInput() {
    return this._urlSet;
  }

  // url_wo - computed: false, optional: true, required: false
  private _urlWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get urlWo() {
    return this.getStringAttribute('url_wo');
  }
  public set urlWo(value: string) {
    this._urlWo = value;
  }
  public resetUrlWo() {
    this._urlWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlWoInput() {
    return this._urlWo;
  }
}
export interface NotificationDestinationConfigPagerduty {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#integration_key NotificationDestination#integration_key}
  */
  readonly integrationKey?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#integration_key_set NotificationDestination#integration_key_set}
  */
  readonly integrationKeySet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#integration_key_wo NotificationDestination#integration_key_wo}
  */
  readonly integrationKeyWo?: string;
}

export function notificationDestinationConfigPagerdutyToTerraform(struct?: NotificationDestinationConfigPagerdutyOutputReference | NotificationDestinationConfigPagerduty): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    integration_key: cdktn.stringToTerraform(struct!.integrationKey),
    integration_key_set: cdktn.booleanToTerraform(struct!.integrationKeySet),
    integration_key_wo: cdktn.stringToTerraform(struct!.integrationKeyWo),
  }
}


export function notificationDestinationConfigPagerdutyToHclTerraform(struct?: NotificationDestinationConfigPagerdutyOutputReference | NotificationDestinationConfigPagerduty): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    integration_key: {
      value: cdktn.stringToHclTerraform(struct!.integrationKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    integration_key_set: {
      value: cdktn.booleanToHclTerraform(struct!.integrationKeySet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    integration_key_wo: {
      value: cdktn.stringToHclTerraform(struct!.integrationKeyWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigPagerdutyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigPagerduty | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._integrationKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.integrationKey = this._integrationKey;
    }
    if (this._integrationKeySet !== undefined) {
      hasAnyValues = true;
      internalValueResult.integrationKeySet = this._integrationKeySet;
    }
    if (this._integrationKeyWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.integrationKeyWo = this._integrationKeyWo;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigPagerduty | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._integrationKey = undefined;
      this._integrationKeySet = undefined;
      this._integrationKeyWo = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._integrationKey = value.integrationKey;
      this._integrationKeySet = value.integrationKeySet;
      this._integrationKeyWo = value.integrationKeyWo;
    }
  }

  // integration_key - computed: false, optional: true, required: false
  private _integrationKey?: string; 
  public get integrationKey() {
    return this.getStringAttribute('integration_key');
  }
  public set integrationKey(value: string) {
    this._integrationKey = value;
  }
  public resetIntegrationKey() {
    this._integrationKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationKeyInput() {
    return this._integrationKey;
  }

  // integration_key_set - computed: true, optional: true, required: false
  private _integrationKeySet?: boolean | cdktn.IResolvable; 
  public get integrationKeySet() {
    return this.getBooleanAttribute('integration_key_set');
  }
  public set integrationKeySet(value: boolean | cdktn.IResolvable) {
    this._integrationKeySet = value;
  }
  public resetIntegrationKeySet() {
    this._integrationKeySet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationKeySetInput() {
    return this._integrationKeySet;
  }

  // integration_key_wo - computed: false, optional: true, required: false
  private _integrationKeyWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get integrationKeyWo() {
    return this.getStringAttribute('integration_key_wo');
  }
  public set integrationKeyWo(value: string) {
    this._integrationKeyWo = value;
  }
  public resetIntegrationKeyWo() {
    this._integrationKeyWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get integrationKeyWoInput() {
    return this._integrationKeyWo;
  }
}
export interface NotificationDestinationConfigServiceNow {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_client_id NotificationDestination#oauth_client_id}
  */
  readonly oauthClientId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_client_id_set NotificationDestination#oauth_client_id_set}
  */
  readonly oauthClientIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_client_secret NotificationDestination#oauth_client_secret}
  */
  readonly oauthClientSecret?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_client_secret_set NotificationDestination#oauth_client_secret_set}
  */
  readonly oauthClientSecretSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_token_url NotificationDestination#oauth_token_url}
  */
  readonly oauthTokenUrl?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_token_url_set NotificationDestination#oauth_token_url_set}
  */
  readonly oauthTokenUrlSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#table_scope NotificationDestination#table_scope}
  */
  readonly tableScope?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url NotificationDestination#url}
  */
  readonly url?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_set NotificationDestination#url_set}
  */
  readonly urlSet?: boolean | cdktn.IResolvable;
}

export function notificationDestinationConfigServiceNowToTerraform(struct?: NotificationDestinationConfigServiceNowOutputReference | NotificationDestinationConfigServiceNow): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    oauth_client_id: cdktn.stringToTerraform(struct!.oauthClientId),
    oauth_client_id_set: cdktn.booleanToTerraform(struct!.oauthClientIdSet),
    oauth_client_secret: cdktn.stringToTerraform(struct!.oauthClientSecret),
    oauth_client_secret_set: cdktn.booleanToTerraform(struct!.oauthClientSecretSet),
    oauth_token_url: cdktn.stringToTerraform(struct!.oauthTokenUrl),
    oauth_token_url_set: cdktn.booleanToTerraform(struct!.oauthTokenUrlSet),
    table_scope: cdktn.stringToTerraform(struct!.tableScope),
    url: cdktn.stringToTerraform(struct!.url),
    url_set: cdktn.booleanToTerraform(struct!.urlSet),
  }
}


export function notificationDestinationConfigServiceNowToHclTerraform(struct?: NotificationDestinationConfigServiceNowOutputReference | NotificationDestinationConfigServiceNow): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    oauth_client_id: {
      value: cdktn.stringToHclTerraform(struct!.oauthClientId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    oauth_client_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.oauthClientIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    oauth_client_secret: {
      value: cdktn.stringToHclTerraform(struct!.oauthClientSecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    oauth_client_secret_set: {
      value: cdktn.booleanToHclTerraform(struct!.oauthClientSecretSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    oauth_token_url: {
      value: cdktn.stringToHclTerraform(struct!.oauthTokenUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    oauth_token_url_set: {
      value: cdktn.booleanToHclTerraform(struct!.oauthTokenUrlSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    table_scope: {
      value: cdktn.stringToHclTerraform(struct!.tableScope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url_set: {
      value: cdktn.booleanToHclTerraform(struct!.urlSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigServiceNowOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigServiceNow | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._oauthClientId !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthClientId = this._oauthClientId;
    }
    if (this._oauthClientIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthClientIdSet = this._oauthClientIdSet;
    }
    if (this._oauthClientSecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthClientSecret = this._oauthClientSecret;
    }
    if (this._oauthClientSecretSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthClientSecretSet = this._oauthClientSecretSet;
    }
    if (this._oauthTokenUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthTokenUrl = this._oauthTokenUrl;
    }
    if (this._oauthTokenUrlSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthTokenUrlSet = this._oauthTokenUrlSet;
    }
    if (this._tableScope !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableScope = this._tableScope;
    }
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._urlSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlSet = this._urlSet;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigServiceNow | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._oauthClientId = undefined;
      this._oauthClientIdSet = undefined;
      this._oauthClientSecret = undefined;
      this._oauthClientSecretSet = undefined;
      this._oauthTokenUrl = undefined;
      this._oauthTokenUrlSet = undefined;
      this._tableScope = undefined;
      this._url = undefined;
      this._urlSet = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._oauthClientId = value.oauthClientId;
      this._oauthClientIdSet = value.oauthClientIdSet;
      this._oauthClientSecret = value.oauthClientSecret;
      this._oauthClientSecretSet = value.oauthClientSecretSet;
      this._oauthTokenUrl = value.oauthTokenUrl;
      this._oauthTokenUrlSet = value.oauthTokenUrlSet;
      this._tableScope = value.tableScope;
      this._url = value.url;
      this._urlSet = value.urlSet;
    }
  }

  // oauth_client_id - computed: false, optional: true, required: false
  private _oauthClientId?: string; 
  public get oauthClientId() {
    return this.getStringAttribute('oauth_client_id');
  }
  public set oauthClientId(value: string) {
    this._oauthClientId = value;
  }
  public resetOauthClientId() {
    this._oauthClientId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthClientIdInput() {
    return this._oauthClientId;
  }

  // oauth_client_id_set - computed: false, optional: true, required: false
  private _oauthClientIdSet?: boolean | cdktn.IResolvable; 
  public get oauthClientIdSet() {
    return this.getBooleanAttribute('oauth_client_id_set');
  }
  public set oauthClientIdSet(value: boolean | cdktn.IResolvable) {
    this._oauthClientIdSet = value;
  }
  public resetOauthClientIdSet() {
    this._oauthClientIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthClientIdSetInput() {
    return this._oauthClientIdSet;
  }

  // oauth_client_secret - computed: false, optional: true, required: false
  private _oauthClientSecret?: string; 
  public get oauthClientSecret() {
    return this.getStringAttribute('oauth_client_secret');
  }
  public set oauthClientSecret(value: string) {
    this._oauthClientSecret = value;
  }
  public resetOauthClientSecret() {
    this._oauthClientSecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthClientSecretInput() {
    return this._oauthClientSecret;
  }

  // oauth_client_secret_set - computed: false, optional: true, required: false
  private _oauthClientSecretSet?: boolean | cdktn.IResolvable; 
  public get oauthClientSecretSet() {
    return this.getBooleanAttribute('oauth_client_secret_set');
  }
  public set oauthClientSecretSet(value: boolean | cdktn.IResolvable) {
    this._oauthClientSecretSet = value;
  }
  public resetOauthClientSecretSet() {
    this._oauthClientSecretSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthClientSecretSetInput() {
    return this._oauthClientSecretSet;
  }

  // oauth_token_url - computed: false, optional: true, required: false
  private _oauthTokenUrl?: string; 
  public get oauthTokenUrl() {
    return this.getStringAttribute('oauth_token_url');
  }
  public set oauthTokenUrl(value: string) {
    this._oauthTokenUrl = value;
  }
  public resetOauthTokenUrl() {
    this._oauthTokenUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthTokenUrlInput() {
    return this._oauthTokenUrl;
  }

  // oauth_token_url_set - computed: false, optional: true, required: false
  private _oauthTokenUrlSet?: boolean | cdktn.IResolvable; 
  public get oauthTokenUrlSet() {
    return this.getBooleanAttribute('oauth_token_url_set');
  }
  public set oauthTokenUrlSet(value: boolean | cdktn.IResolvable) {
    this._oauthTokenUrlSet = value;
  }
  public resetOauthTokenUrlSet() {
    this._oauthTokenUrlSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthTokenUrlSetInput() {
    return this._oauthTokenUrlSet;
  }

  // table_scope - computed: false, optional: true, required: false
  private _tableScope?: string; 
  public get tableScope() {
    return this.getStringAttribute('table_scope');
  }
  public set tableScope(value: string) {
    this._tableScope = value;
  }
  public resetTableScope() {
    this._tableScope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tableScopeInput() {
    return this._tableScope;
  }

  // url - computed: false, optional: true, required: false
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  public resetUrl() {
    this._url = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // url_set - computed: false, optional: true, required: false
  private _urlSet?: boolean | cdktn.IResolvable; 
  public get urlSet() {
    return this.getBooleanAttribute('url_set');
  }
  public set urlSet(value: boolean | cdktn.IResolvable) {
    this._urlSet = value;
  }
  public resetUrlSet() {
    this._urlSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlSetInput() {
    return this._urlSet;
  }
}
export interface NotificationDestinationConfigSlack {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_id NotificationDestination#channel_id}
  */
  readonly channelId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#channel_id_set NotificationDestination#channel_id_set}
  */
  readonly channelIdSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_token NotificationDestination#oauth_token}
  */
  readonly oauthToken?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_token_set NotificationDestination#oauth_token_set}
  */
  readonly oauthTokenSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#oauth_token_wo NotificationDestination#oauth_token_wo}
  */
  readonly oauthTokenWo?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url NotificationDestination#url}
  */
  readonly url?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_set NotificationDestination#url_set}
  */
  readonly urlSet?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#url_wo NotificationDestination#url_wo}
  */
  readonly urlWo?: string;
}

export function notificationDestinationConfigSlackToTerraform(struct?: NotificationDestinationConfigSlackOutputReference | NotificationDestinationConfigSlack): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    channel_id: cdktn.stringToTerraform(struct!.channelId),
    channel_id_set: cdktn.booleanToTerraform(struct!.channelIdSet),
    oauth_token: cdktn.stringToTerraform(struct!.oauthToken),
    oauth_token_set: cdktn.booleanToTerraform(struct!.oauthTokenSet),
    oauth_token_wo: cdktn.stringToTerraform(struct!.oauthTokenWo),
    url: cdktn.stringToTerraform(struct!.url),
    url_set: cdktn.booleanToTerraform(struct!.urlSet),
    url_wo: cdktn.stringToTerraform(struct!.urlWo),
  }
}


export function notificationDestinationConfigSlackToHclTerraform(struct?: NotificationDestinationConfigSlackOutputReference | NotificationDestinationConfigSlack): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    channel_id: {
      value: cdktn.stringToHclTerraform(struct!.channelId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    channel_id_set: {
      value: cdktn.booleanToHclTerraform(struct!.channelIdSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    oauth_token: {
      value: cdktn.stringToHclTerraform(struct!.oauthToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    oauth_token_set: {
      value: cdktn.booleanToHclTerraform(struct!.oauthTokenSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    oauth_token_wo: {
      value: cdktn.stringToHclTerraform(struct!.oauthTokenWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url_set: {
      value: cdktn.booleanToHclTerraform(struct!.urlSet),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    url_wo: {
      value: cdktn.stringToHclTerraform(struct!.urlWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigSlackOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigSlack | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._channelId !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelId = this._channelId;
    }
    if (this._channelIdSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.channelIdSet = this._channelIdSet;
    }
    if (this._oauthToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthToken = this._oauthToken;
    }
    if (this._oauthTokenSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthTokenSet = this._oauthTokenSet;
    }
    if (this._oauthTokenWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.oauthTokenWo = this._oauthTokenWo;
    }
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._urlSet !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlSet = this._urlSet;
    }
    if (this._urlWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.urlWo = this._urlWo;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigSlack | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._channelId = undefined;
      this._channelIdSet = undefined;
      this._oauthToken = undefined;
      this._oauthTokenSet = undefined;
      this._oauthTokenWo = undefined;
      this._url = undefined;
      this._urlSet = undefined;
      this._urlWo = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._channelId = value.channelId;
      this._channelIdSet = value.channelIdSet;
      this._oauthToken = value.oauthToken;
      this._oauthTokenSet = value.oauthTokenSet;
      this._oauthTokenWo = value.oauthTokenWo;
      this._url = value.url;
      this._urlSet = value.urlSet;
      this._urlWo = value.urlWo;
    }
  }

  // channel_id - computed: false, optional: true, required: false
  private _channelId?: string; 
  public get channelId() {
    return this.getStringAttribute('channel_id');
  }
  public set channelId(value: string) {
    this._channelId = value;
  }
  public resetChannelId() {
    this._channelId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelIdInput() {
    return this._channelId;
  }

  // channel_id_set - computed: true, optional: true, required: false
  private _channelIdSet?: boolean | cdktn.IResolvable; 
  public get channelIdSet() {
    return this.getBooleanAttribute('channel_id_set');
  }
  public set channelIdSet(value: boolean | cdktn.IResolvable) {
    this._channelIdSet = value;
  }
  public resetChannelIdSet() {
    this._channelIdSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get channelIdSetInput() {
    return this._channelIdSet;
  }

  // oauth_token - computed: false, optional: true, required: false
  private _oauthToken?: string; 
  public get oauthToken() {
    return this.getStringAttribute('oauth_token');
  }
  public set oauthToken(value: string) {
    this._oauthToken = value;
  }
  public resetOauthToken() {
    this._oauthToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthTokenInput() {
    return this._oauthToken;
  }

  // oauth_token_set - computed: true, optional: true, required: false
  private _oauthTokenSet?: boolean | cdktn.IResolvable; 
  public get oauthTokenSet() {
    return this.getBooleanAttribute('oauth_token_set');
  }
  public set oauthTokenSet(value: boolean | cdktn.IResolvable) {
    this._oauthTokenSet = value;
  }
  public resetOauthTokenSet() {
    this._oauthTokenSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthTokenSetInput() {
    return this._oauthTokenSet;
  }

  // oauth_token_wo - computed: false, optional: true, required: false
  private _oauthTokenWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get oauthTokenWo() {
    return this.getStringAttribute('oauth_token_wo');
  }
  public set oauthTokenWo(value: string) {
    this._oauthTokenWo = value;
  }
  public resetOauthTokenWo() {
    this._oauthTokenWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oauthTokenWoInput() {
    return this._oauthTokenWo;
  }

  // url - computed: false, optional: true, required: false
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  public resetUrl() {
    this._url = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // url_set - computed: true, optional: true, required: false
  private _urlSet?: boolean | cdktn.IResolvable; 
  public get urlSet() {
    return this.getBooleanAttribute('url_set');
  }
  public set urlSet(value: boolean | cdktn.IResolvable) {
    this._urlSet = value;
  }
  public resetUrlSet() {
    this._urlSet = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlSetInput() {
    return this._urlSet;
  }

  // url_wo - computed: false, optional: true, required: false
  private _urlWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get urlWo() {
    return this.getStringAttribute('url_wo');
  }
  public set urlWo(value: string) {
    this._urlWo = value;
  }
  public resetUrlWo() {
    this._urlWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlWoInput() {
    return this._urlWo;
  }
}
export interface NotificationDestinationConfigA {
  /**
  * asana block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#asana NotificationDestination#asana}
  */
  readonly asana?: NotificationDestinationConfigAsana;
  /**
  * databricks_app_slack block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#databricks_app_slack NotificationDestination#databricks_app_slack}
  */
  readonly databricksAppSlack?: NotificationDestinationConfigDatabricksAppSlack;
  /**
  * databricks_app_teams block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#databricks_app_teams NotificationDestination#databricks_app_teams}
  */
  readonly databricksAppTeams?: NotificationDestinationConfigDatabricksAppTeams;
  /**
  * email block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#email NotificationDestination#email}
  */
  readonly email?: NotificationDestinationConfigEmail;
  /**
  * event_bridge block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#event_bridge NotificationDestination#event_bridge}
  */
  readonly eventBridge?: NotificationDestinationConfigEventBridge;
  /**
  * generic_webhook block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#generic_webhook NotificationDestination#generic_webhook}
  */
  readonly genericWebhook?: NotificationDestinationConfigGenericWebhook;
  /**
  * microsoft_teams block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#microsoft_teams NotificationDestination#microsoft_teams}
  */
  readonly microsoftTeams?: NotificationDestinationConfigMicrosoftTeams;
  /**
  * pagerduty block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#pagerduty NotificationDestination#pagerduty}
  */
  readonly pagerduty?: NotificationDestinationConfigPagerduty;
  /**
  * service_now block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#service_now NotificationDestination#service_now}
  */
  readonly serviceNow?: NotificationDestinationConfigServiceNow;
  /**
  * slack block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#slack NotificationDestination#slack}
  */
  readonly slack?: NotificationDestinationConfigSlack;
}

export function notificationDestinationConfigAToTerraform(struct?: NotificationDestinationConfigAOutputReference | NotificationDestinationConfigA): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    asana: notificationDestinationConfigAsanaToTerraform(struct!.asana),
    databricks_app_slack: notificationDestinationConfigDatabricksAppSlackToTerraform(struct!.databricksAppSlack),
    databricks_app_teams: notificationDestinationConfigDatabricksAppTeamsToTerraform(struct!.databricksAppTeams),
    email: notificationDestinationConfigEmailToTerraform(struct!.email),
    event_bridge: notificationDestinationConfigEventBridgeToTerraform(struct!.eventBridge),
    generic_webhook: notificationDestinationConfigGenericWebhookToTerraform(struct!.genericWebhook),
    microsoft_teams: notificationDestinationConfigMicrosoftTeamsToTerraform(struct!.microsoftTeams),
    pagerduty: notificationDestinationConfigPagerdutyToTerraform(struct!.pagerduty),
    service_now: notificationDestinationConfigServiceNowToTerraform(struct!.serviceNow),
    slack: notificationDestinationConfigSlackToTerraform(struct!.slack),
  }
}


export function notificationDestinationConfigAToHclTerraform(struct?: NotificationDestinationConfigAOutputReference | NotificationDestinationConfigA): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    asana: {
      value: notificationDestinationConfigAsanaToHclTerraform(struct!.asana),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigAsanaList",
    },
    databricks_app_slack: {
      value: notificationDestinationConfigDatabricksAppSlackToHclTerraform(struct!.databricksAppSlack),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigDatabricksAppSlackList",
    },
    databricks_app_teams: {
      value: notificationDestinationConfigDatabricksAppTeamsToHclTerraform(struct!.databricksAppTeams),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigDatabricksAppTeamsList",
    },
    email: {
      value: notificationDestinationConfigEmailToHclTerraform(struct!.email),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigEmailList",
    },
    event_bridge: {
      value: notificationDestinationConfigEventBridgeToHclTerraform(struct!.eventBridge),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigEventBridgeList",
    },
    generic_webhook: {
      value: notificationDestinationConfigGenericWebhookToHclTerraform(struct!.genericWebhook),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigGenericWebhookList",
    },
    microsoft_teams: {
      value: notificationDestinationConfigMicrosoftTeamsToHclTerraform(struct!.microsoftTeams),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigMicrosoftTeamsList",
    },
    pagerduty: {
      value: notificationDestinationConfigPagerdutyToHclTerraform(struct!.pagerduty),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigPagerdutyList",
    },
    service_now: {
      value: notificationDestinationConfigServiceNowToHclTerraform(struct!.serviceNow),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigServiceNowList",
    },
    slack: {
      value: notificationDestinationConfigSlackToHclTerraform(struct!.slack),
      isBlock: true,
      type: "list",
      storageClassType: "NotificationDestinationConfigSlackList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationConfigAOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationConfigA | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._asana?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.asana = this._asana?.internalValue;
    }
    if (this._databricksAppSlack?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.databricksAppSlack = this._databricksAppSlack?.internalValue;
    }
    if (this._databricksAppTeams?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.databricksAppTeams = this._databricksAppTeams?.internalValue;
    }
    if (this._email?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.email = this._email?.internalValue;
    }
    if (this._eventBridge?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventBridge = this._eventBridge?.internalValue;
    }
    if (this._genericWebhook?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.genericWebhook = this._genericWebhook?.internalValue;
    }
    if (this._microsoftTeams?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.microsoftTeams = this._microsoftTeams?.internalValue;
    }
    if (this._pagerduty?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.pagerduty = this._pagerduty?.internalValue;
    }
    if (this._serviceNow?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceNow = this._serviceNow?.internalValue;
    }
    if (this._slack?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.slack = this._slack?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationConfigA | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._asana.internalValue = undefined;
      this._databricksAppSlack.internalValue = undefined;
      this._databricksAppTeams.internalValue = undefined;
      this._email.internalValue = undefined;
      this._eventBridge.internalValue = undefined;
      this._genericWebhook.internalValue = undefined;
      this._microsoftTeams.internalValue = undefined;
      this._pagerduty.internalValue = undefined;
      this._serviceNow.internalValue = undefined;
      this._slack.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._asana.internalValue = value.asana;
      this._databricksAppSlack.internalValue = value.databricksAppSlack;
      this._databricksAppTeams.internalValue = value.databricksAppTeams;
      this._email.internalValue = value.email;
      this._eventBridge.internalValue = value.eventBridge;
      this._genericWebhook.internalValue = value.genericWebhook;
      this._microsoftTeams.internalValue = value.microsoftTeams;
      this._pagerduty.internalValue = value.pagerduty;
      this._serviceNow.internalValue = value.serviceNow;
      this._slack.internalValue = value.slack;
    }
  }

  // asana - computed: false, optional: true, required: false
  private _asana = new NotificationDestinationConfigAsanaOutputReference(this, "asana");
  public get asana() {
    return this._asana;
  }
  public putAsana(value: NotificationDestinationConfigAsana) {
    this._asana.internalValue = value;
  }
  public resetAsana() {
    this._asana.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get asanaInput() {
    return this._asana.internalValue;
  }

  // databricks_app_slack - computed: false, optional: true, required: false
  private _databricksAppSlack = new NotificationDestinationConfigDatabricksAppSlackOutputReference(this, "databricks_app_slack");
  public get databricksAppSlack() {
    return this._databricksAppSlack;
  }
  public putDatabricksAppSlack(value: NotificationDestinationConfigDatabricksAppSlack) {
    this._databricksAppSlack.internalValue = value;
  }
  public resetDatabricksAppSlack() {
    this._databricksAppSlack.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databricksAppSlackInput() {
    return this._databricksAppSlack.internalValue;
  }

  // databricks_app_teams - computed: false, optional: true, required: false
  private _databricksAppTeams = new NotificationDestinationConfigDatabricksAppTeamsOutputReference(this, "databricks_app_teams");
  public get databricksAppTeams() {
    return this._databricksAppTeams;
  }
  public putDatabricksAppTeams(value: NotificationDestinationConfigDatabricksAppTeams) {
    this._databricksAppTeams.internalValue = value;
  }
  public resetDatabricksAppTeams() {
    this._databricksAppTeams.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databricksAppTeamsInput() {
    return this._databricksAppTeams.internalValue;
  }

  // email - computed: false, optional: true, required: false
  private _email = new NotificationDestinationConfigEmailOutputReference(this, "email");
  public get email() {
    return this._email;
  }
  public putEmail(value: NotificationDestinationConfigEmail) {
    this._email.internalValue = value;
  }
  public resetEmail() {
    this._email.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get emailInput() {
    return this._email.internalValue;
  }

  // event_bridge - computed: false, optional: true, required: false
  private _eventBridge = new NotificationDestinationConfigEventBridgeOutputReference(this, "event_bridge");
  public get eventBridge() {
    return this._eventBridge;
  }
  public putEventBridge(value: NotificationDestinationConfigEventBridge) {
    this._eventBridge.internalValue = value;
  }
  public resetEventBridge() {
    this._eventBridge.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventBridgeInput() {
    return this._eventBridge.internalValue;
  }

  // generic_webhook - computed: false, optional: true, required: false
  private _genericWebhook = new NotificationDestinationConfigGenericWebhookOutputReference(this, "generic_webhook");
  public get genericWebhook() {
    return this._genericWebhook;
  }
  public putGenericWebhook(value: NotificationDestinationConfigGenericWebhook) {
    this._genericWebhook.internalValue = value;
  }
  public resetGenericWebhook() {
    this._genericWebhook.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get genericWebhookInput() {
    return this._genericWebhook.internalValue;
  }

  // microsoft_teams - computed: false, optional: true, required: false
  private _microsoftTeams = new NotificationDestinationConfigMicrosoftTeamsOutputReference(this, "microsoft_teams");
  public get microsoftTeams() {
    return this._microsoftTeams;
  }
  public putMicrosoftTeams(value: NotificationDestinationConfigMicrosoftTeams) {
    this._microsoftTeams.internalValue = value;
  }
  public resetMicrosoftTeams() {
    this._microsoftTeams.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get microsoftTeamsInput() {
    return this._microsoftTeams.internalValue;
  }

  // pagerduty - computed: false, optional: true, required: false
  private _pagerduty = new NotificationDestinationConfigPagerdutyOutputReference(this, "pagerduty");
  public get pagerduty() {
    return this._pagerduty;
  }
  public putPagerduty(value: NotificationDestinationConfigPagerduty) {
    this._pagerduty.internalValue = value;
  }
  public resetPagerduty() {
    this._pagerduty.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pagerdutyInput() {
    return this._pagerduty.internalValue;
  }

  // service_now - computed: false, optional: true, required: false
  private _serviceNow = new NotificationDestinationConfigServiceNowOutputReference(this, "service_now");
  public get serviceNow() {
    return this._serviceNow;
  }
  public putServiceNow(value: NotificationDestinationConfigServiceNow) {
    this._serviceNow.internalValue = value;
  }
  public resetServiceNow() {
    this._serviceNow.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceNowInput() {
    return this._serviceNow.internalValue;
  }

  // slack - computed: false, optional: true, required: false
  private _slack = new NotificationDestinationConfigSlackOutputReference(this, "slack");
  public get slack() {
    return this._slack;
  }
  public putSlack(value: NotificationDestinationConfigSlack) {
    this._slack.internalValue = value;
  }
  public resetSlack() {
    this._slack.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get slackInput() {
    return this._slack.internalValue;
  }
}
export interface NotificationDestinationProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#workspace_id NotificationDestination#workspace_id}
  */
  readonly workspaceId?: string;
}

export function notificationDestinationProviderConfigToTerraform(struct?: NotificationDestinationProviderConfigOutputReference | NotificationDestinationProviderConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function notificationDestinationProviderConfigToHclTerraform(struct?: NotificationDestinationProviderConfigOutputReference | NotificationDestinationProviderConfig): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    workspace_id: {
      value: cdktn.stringToHclTerraform(struct!.workspaceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationDestinationProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NotificationDestinationProviderConfig | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._workspaceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceId = this._workspaceId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationDestinationProviderConfig | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._workspaceId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._workspaceId = value.workspaceId;
    }
  }

  // workspace_id - computed: true, optional: true, required: false
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  public resetWorkspaceId() {
    this._workspaceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdInput() {
    return this._workspaceId;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination databricks_notification_destination}
*/
export class NotificationDestination extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_notification_destination";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a NotificationDestination resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the NotificationDestination to import
  * @param importFromId The id of the existing NotificationDestination that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the NotificationDestination to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_notification_destination", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/notification_destination databricks_notification_destination} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options NotificationDestinationConfig
  */
  public constructor(scope: Construct, id: string, config: NotificationDestinationConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_notification_destination',
      terraformGeneratorMetadata: {
        providerName: 'databricks',
        providerVersion: '1.147.1',
        providerVersionConstraint: '~> 1.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._configWoVersion = config.configWoVersion;
    this._destinationType = config.destinationType;
    this._displayName = config.displayName;
    this._id = config.id;
    this._config.internalValue = config.config;
    this._providerConfig.internalValue = config.providerConfig;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // config_wo_version - computed: false, optional: true, required: false
  private _configWoVersion?: number; 
  public get configWoVersion() {
    return this.getNumberAttribute('config_wo_version');
  }
  public set configWoVersion(value: number) {
    this._configWoVersion = value;
  }
  public resetConfigWoVersion() {
    this._configWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get configWoVersionInput() {
    return this._configWoVersion;
  }

  // destination_type - computed: true, optional: true, required: false
  private _destinationType?: string; 
  public get destinationType() {
    return this.getStringAttribute('destination_type');
  }
  public set destinationType(value: string) {
    this._destinationType = value;
  }
  public resetDestinationType() {
    this._destinationType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get destinationTypeInput() {
    return this._destinationType;
  }

  // display_name - computed: false, optional: false, required: true
  private _displayName?: string; 
  public get displayName() {
    return this.getStringAttribute('display_name');
  }
  public set displayName(value: string) {
    this._displayName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNameInput() {
    return this._displayName;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // config - computed: false, optional: true, required: false
  private _config = new NotificationDestinationConfigAOutputReference(this, "config");
  public get config() {
    return this._config;
  }
  public putConfig(value: NotificationDestinationConfigA) {
    this._config.internalValue = value;
  }
  public resetConfig() {
    this._config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get configInput() {
    return this._config.internalValue;
  }

  // provider_config - computed: false, optional: true, required: false
  private _providerConfig = new NotificationDestinationProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: NotificationDestinationProviderConfig) {
    this._providerConfig.internalValue = value;
  }
  public resetProviderConfig() {
    this._providerConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigInput() {
    return this._providerConfig.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      config_wo_version: cdktn.numberToTerraform(this._configWoVersion),
      destination_type: cdktn.stringToTerraform(this._destinationType),
      display_name: cdktn.stringToTerraform(this._displayName),
      id: cdktn.stringToTerraform(this._id),
      config: notificationDestinationConfigAToTerraform(this._config.internalValue),
      provider_config: notificationDestinationProviderConfigToTerraform(this._providerConfig.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      config_wo_version: {
        value: cdktn.numberToHclTerraform(this._configWoVersion),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      destination_type: {
        value: cdktn.stringToHclTerraform(this._destinationType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      display_name: {
        value: cdktn.stringToHclTerraform(this._displayName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      config: {
        value: notificationDestinationConfigAToHclTerraform(this._config.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NotificationDestinationConfigAList",
      },
      provider_config: {
        value: notificationDestinationProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NotificationDestinationProviderConfigList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface ZeroOpsAgentNotificationSubscriptionConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions ZeroOpsAgentNotificationSubscription#event_subscriptions}
  */
  readonly eventSubscriptions?: ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#parent ZeroOpsAgentNotificationSubscription#parent}
  */
  readonly parent: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#provider_config ZeroOpsAgentNotificationSubscription#provider_config}
  */
  readonly providerConfig?: ZeroOpsAgentNotificationSubscriptionProviderConfig;
}
export interface ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#destination_id ZeroOpsAgentNotificationSubscription#destination_id}
  */
  readonly destinationId?: string;
}

export function zeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToTerraform(struct?: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    destination_id: cdktn.stringToTerraform(struct!.destinationId),
  }
}


export function zeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToHclTerraform(struct?: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    destination_id: {
      value: cdktn.stringToHclTerraform(struct!.destinationId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._destinationId !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinationId = this._destinationId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._destinationId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._destinationId = value.destinationId;
    }
  }

  // destination_id - computed: false, optional: true, required: false
  private _destinationId?: string; 
  public get destinationId() {
    return this.getStringAttribute('destination_id');
  }
  public set destinationId(value: string) {
    this._destinationId = value;
  }
  public resetDestinationId() {
    this._destinationId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get destinationIdInput() {
    return this._destinationId;
  }
}

export class ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList extends cdktn.ComplexList {
  public internalValue? : ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference {
    return new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ZeroOpsAgentNotificationSubscriptionEventSubscriptions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#event_type ZeroOpsAgentNotificationSubscription#event_type}
  */
  readonly eventType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#receivers ZeroOpsAgentNotificationSubscription#receivers}
  */
  readonly receivers: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] | cdktn.IResolvable;
}

export function zeroOpsAgentNotificationSubscriptionEventSubscriptionsToTerraform(struct?: ZeroOpsAgentNotificationSubscriptionEventSubscriptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    event_type: cdktn.stringToTerraform(struct!.eventType),
    receivers: cdktn.listMapper(zeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToTerraform, false)(struct!.receivers),
  }
}


export function zeroOpsAgentNotificationSubscriptionEventSubscriptionsToHclTerraform(struct?: ZeroOpsAgentNotificationSubscriptionEventSubscriptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    event_type: {
      value: cdktn.stringToHclTerraform(struct!.eventType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    receivers: {
      value: cdktn.listMapperHcl(zeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToHclTerraform, false)(struct!.receivers),
      isBlock: true,
      type: "set",
      storageClassType: "ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): ZeroOpsAgentNotificationSubscriptionEventSubscriptions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._eventType !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventType = this._eventType;
    }
    if (this._receivers?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.receivers = this._receivers?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ZeroOpsAgentNotificationSubscriptionEventSubscriptions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._eventType = undefined;
      this._receivers.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._eventType = value.eventType;
      this._receivers.internalValue = value.receivers;
    }
  }

  // event_type - computed: false, optional: false, required: true
  private _eventType?: string; 
  public get eventType() {
    return this.getStringAttribute('event_type');
  }
  public set eventType(value: string) {
    this._eventType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get eventTypeInput() {
    return this._eventType;
  }

  // receivers - computed: false, optional: false, required: true
  private _receivers = new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(this, "receivers", true);
  public get receivers() {
    return this._receivers;
  }
  public putReceivers(value: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] | cdktn.IResolvable) {
    this._receivers.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get receiversInput() {
    return this._receivers.internalValue;
  }
}

export class ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList extends cdktn.ComplexList {
  public internalValue? : ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference {
    return new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ZeroOpsAgentNotificationSubscriptionProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id ZeroOpsAgentNotificationSubscription#workspace_id}
  */
  readonly workspaceId?: string;
}

export function zeroOpsAgentNotificationSubscriptionProviderConfigToTerraform(struct?: ZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function zeroOpsAgentNotificationSubscriptionProviderConfigToHclTerraform(struct?: ZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable): any {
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

export class ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): ZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._workspaceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceId = this._workspaceId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._workspaceId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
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
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription databricks_zero_ops_agent_notification_subscription}
*/
export class ZeroOpsAgentNotificationSubscription extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_zero_ops_agent_notification_subscription";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ZeroOpsAgentNotificationSubscription to import
  * @param importFromId The id of the existing ZeroOpsAgentNotificationSubscription that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ZeroOpsAgentNotificationSubscription to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_zero_ops_agent_notification_subscription", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/resources/zero_ops_agent_notification_subscription databricks_zero_ops_agent_notification_subscription} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ZeroOpsAgentNotificationSubscriptionConfig
  */
  public constructor(scope: Construct, id: string, config: ZeroOpsAgentNotificationSubscriptionConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_zero_ops_agent_notification_subscription',
      terraformGeneratorMetadata: {
        providerName: 'databricks',
        providerVersion: '1.148.0',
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
    this._eventSubscriptions.internalValue = config.eventSubscriptions;
    this._parent = config.parent;
    this._providerConfig.internalValue = config.providerConfig;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // event_subscriptions - computed: false, optional: true, required: false
  private _eventSubscriptions = new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(this, "event_subscriptions", true);
  public get eventSubscriptions() {
    return this._eventSubscriptions;
  }
  public putEventSubscriptions(value: ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] | cdktn.IResolvable) {
    this._eventSubscriptions.internalValue = value;
  }
  public resetEventSubscriptions() {
    this._eventSubscriptions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventSubscriptionsInput() {
    return this._eventSubscriptions.internalValue;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // parent - computed: false, optional: false, required: true
  private _parent?: string; 
  public get parent() {
    return this.getStringAttribute('parent');
  }
  public set parent(value: string) {
    this._parent = value;
  }
  // Temporarily expose input value. Use with caution.
  public get parentInput() {
    return this._parent;
  }

  // provider_config - computed: true, optional: true, required: false
  private _providerConfig = new ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: ZeroOpsAgentNotificationSubscriptionProviderConfig) {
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
      event_subscriptions: cdktn.listMapper(zeroOpsAgentNotificationSubscriptionEventSubscriptionsToTerraform, false)(this._eventSubscriptions.internalValue),
      parent: cdktn.stringToTerraform(this._parent),
      provider_config: zeroOpsAgentNotificationSubscriptionProviderConfigToTerraform(this._providerConfig.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      event_subscriptions: {
        value: cdktn.listMapperHcl(zeroOpsAgentNotificationSubscriptionEventSubscriptionsToHclTerraform, false)(this._eventSubscriptions.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList",
      },
      parent: {
        value: cdktn.stringToHclTerraform(this._parent),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_config: {
        value: zeroOpsAgentNotificationSubscriptionProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "ZeroOpsAgentNotificationSubscriptionProviderConfig",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataDatabricksZeroOpsAgentNotificationSubscriptionConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#name DataDatabricksZeroOpsAgentNotificationSubscription#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}
  */
  readonly providerConfig?: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig;
}
export interface DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}
  */
  readonly destinationId?: string;
}

export function dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToTerraform(struct?: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    destination_id: cdktn.stringToTerraform(struct!.destinationId),
  }
}


export function dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToHclTerraform(struct?: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers): any {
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

export class DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._destinationId !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinationId = this._destinationId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._destinationId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._destinationId = value.destinationId;
    }
  }

  // destination_id - computed: true, optional: true, required: false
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

export class DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference {
    return new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type DataDatabricksZeroOpsAgentNotificationSubscription#event_type}
  */
  readonly eventType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers DataDatabricksZeroOpsAgentNotificationSubscription#receivers}
  */
  readonly receivers: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] | cdktn.IResolvable;
}

export function dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsToTerraform(struct?: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    event_type: cdktn.stringToTerraform(struct!.eventType),
    receivers: cdktn.listMapper(dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToTerraform, false)(struct!.receivers),
  }
}


export function dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsToHclTerraform(struct?: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions): any {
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
      value: cdktn.listMapperHcl(dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversToHclTerraform, false)(struct!.receivers),
      isBlock: true,
      type: "set",
      storageClassType: "DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions | undefined {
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

  public set internalValue(value: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._eventType = undefined;
      this._receivers.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._eventType = value.eventType;
      this._receivers.internalValue = value.receivers;
    }
  }

  // event_type - computed: true, optional: false, required: true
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

  // receivers - computed: true, optional: false, required: true
  private _receivers = new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(this, "receivers", true);
  public get receivers() {
    return this._receivers;
  }
  public putReceivers(value: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] | cdktn.IResolvable) {
    this._receivers.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get receiversInput() {
    return this._receivers.internalValue;
  }
}

export class DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference {
    return new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}
  */
  readonly workspaceId?: string;
}

export function dataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigToTerraform(struct?: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function dataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigToHclTerraform(struct?: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable): any {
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

export class DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription databricks_zero_ops_agent_notification_subscription}
*/
export class DataDatabricksZeroOpsAgentNotificationSubscription extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_zero_ops_agent_notification_subscription";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataDatabricksZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataDatabricksZeroOpsAgentNotificationSubscription to import
  * @param importFromId The id of the existing DataDatabricksZeroOpsAgentNotificationSubscription that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataDatabricksZeroOpsAgentNotificationSubscription to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_zero_ops_agent_notification_subscription", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/zero_ops_agent_notification_subscription databricks_zero_ops_agent_notification_subscription} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataDatabricksZeroOpsAgentNotificationSubscriptionConfig
  */
  public constructor(scope: Construct, id: string, config: DataDatabricksZeroOpsAgentNotificationSubscriptionConfig) {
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
    this._name = config.name;
    this._providerConfig.internalValue = config.providerConfig;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // event_subscriptions - computed: true, optional: false, required: false
  private _eventSubscriptions = new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(this, "event_subscriptions", true);
  public get eventSubscriptions() {
    return this._eventSubscriptions;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // provider_config - computed: false, optional: true, required: false
  private _providerConfig = new DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig) {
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
      name: cdktn.stringToTerraform(this._name),
      provider_config: dataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigToTerraform(this._providerConfig.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_config: {
        value: dataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

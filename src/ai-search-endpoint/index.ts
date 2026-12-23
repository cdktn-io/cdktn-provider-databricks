/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiSearchEndpointConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#budget_policy_id AiSearchEndpoint#budget_policy_id}
  */
  readonly budgetPolicyId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#custom_tags AiSearchEndpoint#custom_tags}
  */
  readonly customTags?: AiSearchEndpointCustomTags[] | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#endpoint_id AiSearchEndpoint#endpoint_id}
  */
  readonly endpointId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#endpoint_type AiSearchEndpoint#endpoint_type}
  */
  readonly endpointType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#parent AiSearchEndpoint#parent}
  */
  readonly parent: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#provider_config AiSearchEndpoint#provider_config}
  */
  readonly providerConfig?: AiSearchEndpointProviderConfig;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#replica_count AiSearchEndpoint#replica_count}
  */
  readonly replicaCount?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#target_qps AiSearchEndpoint#target_qps}
  */
  readonly targetQps?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#usage_policy_id AiSearchEndpoint#usage_policy_id}
  */
  readonly usagePolicyId?: string;
}
export interface AiSearchEndpointCustomTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#key AiSearchEndpoint#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#value AiSearchEndpoint#value}
  */
  readonly value?: string;
}

export function aiSearchEndpointCustomTagsToTerraform(struct?: AiSearchEndpointCustomTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function aiSearchEndpointCustomTagsToHclTerraform(struct?: AiSearchEndpointCustomTags | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiSearchEndpointCustomTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): AiSearchEndpointCustomTags | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointCustomTags | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._key = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._key = value.key;
      this._value = value.value;
    }
  }

  // key - computed: false, optional: false, required: true
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // value - computed: false, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class AiSearchEndpointCustomTagsList extends cdktn.ComplexList {
  public internalValue? : AiSearchEndpointCustomTags[] | cdktn.IResolvable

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
  public get(index: number): AiSearchEndpointCustomTagsOutputReference {
    return new AiSearchEndpointCustomTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface AiSearchEndpointEndpointStatus {
}

export function aiSearchEndpointEndpointStatusToTerraform(struct?: AiSearchEndpointEndpointStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function aiSearchEndpointEndpointStatusToHclTerraform(struct?: AiSearchEndpointEndpointStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class AiSearchEndpointEndpointStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointEndpointStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointEndpointStatus | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // message - computed: true, optional: false, required: false
  public get message() {
    return this.getStringAttribute('message');
  }

  // state - computed: true, optional: false, required: false
  public get state() {
    return this.getStringAttribute('state');
  }
}
export interface AiSearchEndpointGuidanceTargetQpsIncrease {
}

export function aiSearchEndpointGuidanceTargetQpsIncreaseToTerraform(struct?: AiSearchEndpointGuidanceTargetQpsIncrease): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function aiSearchEndpointGuidanceTargetQpsIncreaseToHclTerraform(struct?: AiSearchEndpointGuidanceTargetQpsIncrease): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class AiSearchEndpointGuidanceTargetQpsIncreaseOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointGuidanceTargetQpsIncrease | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointGuidanceTargetQpsIncrease | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // guidance_type - computed: true, optional: false, required: false
  public get guidanceType() {
    return this.getStringAttribute('guidance_type');
  }

  // limit - computed: true, optional: false, required: false
  public get limit() {
    return this.getStringAttribute('limit');
  }

  // peak_demand_qps - computed: true, optional: false, required: false
  public get peakDemandQps() {
    return this.getNumberAttribute('peak_demand_qps');
  }

  // peak_utilization_percent - computed: true, optional: false, required: false
  public get peakUtilizationPercent() {
    return this.getNumberAttribute('peak_utilization_percent');
  }

  // rejected_query_count - computed: true, optional: false, required: false
  public get rejectedQueryCount() {
    return this.getNumberAttribute('rejected_query_count');
  }

  // suggested_target_qps - computed: true, optional: false, required: false
  public get suggestedTargetQps() {
    return this.getNumberAttribute('suggested_target_qps');
  }
}
export interface AiSearchEndpointGuidanceTargetQpsRecommendation {
}

export function aiSearchEndpointGuidanceTargetQpsRecommendationToTerraform(struct?: AiSearchEndpointGuidanceTargetQpsRecommendation): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function aiSearchEndpointGuidanceTargetQpsRecommendationToHclTerraform(struct?: AiSearchEndpointGuidanceTargetQpsRecommendation): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class AiSearchEndpointGuidanceTargetQpsRecommendationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointGuidanceTargetQpsRecommendation | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointGuidanceTargetQpsRecommendation | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // level - computed: true, optional: false, required: false
  public get level() {
    return this.getStringAttribute('level');
  }

  // peak_qps - computed: true, optional: false, required: false
  public get peakQps() {
    return this.getNumberAttribute('peak_qps');
  }

  // peak_utilization_percent - computed: true, optional: false, required: false
  public get peakUtilizationPercent() {
    return this.getNumberAttribute('peak_utilization_percent');
  }

  // suggested_target_qps - computed: true, optional: false, required: false
  public get suggestedTargetQps() {
    return this.getNumberAttribute('suggested_target_qps');
  }
}
export interface AiSearchEndpointGuidance {
}

export function aiSearchEndpointGuidanceToTerraform(struct?: AiSearchEndpointGuidance): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function aiSearchEndpointGuidanceToHclTerraform(struct?: AiSearchEndpointGuidance): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class AiSearchEndpointGuidanceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointGuidance | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointGuidance | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // applicable_types - computed: true, optional: false, required: false
  public get applicableTypes() {
    return this.getListAttribute('applicable_types');
  }

  // target_qps_increase - computed: true, optional: false, required: false
  private _targetQpsIncrease = new AiSearchEndpointGuidanceTargetQpsIncreaseOutputReference(this, "target_qps_increase");
  public get targetQpsIncrease() {
    return this._targetQpsIncrease;
  }

  // target_qps_recommendation - computed: true, optional: false, required: false
  private _targetQpsRecommendation = new AiSearchEndpointGuidanceTargetQpsRecommendationOutputReference(this, "target_qps_recommendation");
  public get targetQpsRecommendation() {
    return this._targetQpsRecommendation;
  }

  // target_qps_update_time - computed: true, optional: false, required: false
  public get targetQpsUpdateTime() {
    return this.getStringAttribute('target_qps_update_time');
  }
}
export interface AiSearchEndpointProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#workspace_id AiSearchEndpoint#workspace_id}
  */
  readonly workspaceId?: string;
}

export function aiSearchEndpointProviderConfigToTerraform(struct?: AiSearchEndpointProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function aiSearchEndpointProviderConfigToHclTerraform(struct?: AiSearchEndpointProviderConfig | cdktn.IResolvable): any {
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

export class AiSearchEndpointProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: AiSearchEndpointProviderConfig | cdktn.IResolvable | undefined) {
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
export interface AiSearchEndpointScalingInfo {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#requested_target_qps AiSearchEndpoint#requested_target_qps}
  */
  readonly requestedTargetQps?: number;
}

export function aiSearchEndpointScalingInfoToTerraform(struct?: AiSearchEndpointScalingInfo): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    requested_target_qps: cdktn.numberToTerraform(struct!.requestedTargetQps),
  }
}


export function aiSearchEndpointScalingInfoToHclTerraform(struct?: AiSearchEndpointScalingInfo): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    requested_target_qps: {
      value: cdktn.numberToHclTerraform(struct!.requestedTargetQps),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiSearchEndpointScalingInfoOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointScalingInfo | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._requestedTargetQps !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestedTargetQps = this._requestedTargetQps;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointScalingInfo | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._requestedTargetQps = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._requestedTargetQps = value.requestedTargetQps;
    }
  }

  // delayed_reason - computed: true, optional: false, required: false
  public get delayedReason() {
    return this.getStringAttribute('delayed_reason');
  }

  // estimated_completion_time - computed: true, optional: false, required: false
  public get estimatedCompletionTime() {
    return this.getStringAttribute('estimated_completion_time');
  }

  // index_initialization_percentage - computed: true, optional: false, required: false
  public get indexInitializationPercentage() {
    return this.getNumberAttribute('index_initialization_percentage');
  }

  // phase - computed: true, optional: false, required: false
  public get phase() {
    return this.getStringAttribute('phase');
  }

  // requested_target_qps - computed: true, optional: true, required: false
  private _requestedTargetQps?: number; 
  public get requestedTargetQps() {
    return this.getNumberAttribute('requested_target_qps');
  }
  public set requestedTargetQps(value: number) {
    this._requestedTargetQps = value;
  }
  public resetRequestedTargetQps() {
    this._requestedTargetQps = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestedTargetQpsInput() {
    return this._requestedTargetQps;
  }

  // state - computed: true, optional: false, required: false
  public get state() {
    return this.getStringAttribute('state');
  }

  // target_qps_change_allowed_after_time - computed: true, optional: false, required: false
  public get targetQpsChangeAllowedAfterTime() {
    return this.getStringAttribute('target_qps_change_allowed_after_time');
  }
}
export interface AiSearchEndpointThroughputInfo {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#maximum_concurrency_allowed AiSearchEndpoint#maximum_concurrency_allowed}
  */
  readonly maximumConcurrencyAllowed?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#minimal_concurrency_allowed AiSearchEndpoint#minimal_concurrency_allowed}
  */
  readonly minimalConcurrencyAllowed?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#requested_concurrency AiSearchEndpoint#requested_concurrency}
  */
  readonly requestedConcurrency?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#requested_num_replicas AiSearchEndpoint#requested_num_replicas}
  */
  readonly requestedNumReplicas?: number;
}

export function aiSearchEndpointThroughputInfoToTerraform(struct?: AiSearchEndpointThroughputInfo): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    maximum_concurrency_allowed: cdktn.numberToTerraform(struct!.maximumConcurrencyAllowed),
    minimal_concurrency_allowed: cdktn.numberToTerraform(struct!.minimalConcurrencyAllowed),
    requested_concurrency: cdktn.numberToTerraform(struct!.requestedConcurrency),
    requested_num_replicas: cdktn.numberToTerraform(struct!.requestedNumReplicas),
  }
}


export function aiSearchEndpointThroughputInfoToHclTerraform(struct?: AiSearchEndpointThroughputInfo): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    maximum_concurrency_allowed: {
      value: cdktn.numberToHclTerraform(struct!.maximumConcurrencyAllowed),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    minimal_concurrency_allowed: {
      value: cdktn.numberToHclTerraform(struct!.minimalConcurrencyAllowed),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    requested_concurrency: {
      value: cdktn.numberToHclTerraform(struct!.requestedConcurrency),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    requested_num_replicas: {
      value: cdktn.numberToHclTerraform(struct!.requestedNumReplicas),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiSearchEndpointThroughputInfoOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AiSearchEndpointThroughputInfo | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maximumConcurrencyAllowed !== undefined) {
      hasAnyValues = true;
      internalValueResult.maximumConcurrencyAllowed = this._maximumConcurrencyAllowed;
    }
    if (this._minimalConcurrencyAllowed !== undefined) {
      hasAnyValues = true;
      internalValueResult.minimalConcurrencyAllowed = this._minimalConcurrencyAllowed;
    }
    if (this._requestedConcurrency !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestedConcurrency = this._requestedConcurrency;
    }
    if (this._requestedNumReplicas !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestedNumReplicas = this._requestedNumReplicas;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointThroughputInfo | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._maximumConcurrencyAllowed = undefined;
      this._minimalConcurrencyAllowed = undefined;
      this._requestedConcurrency = undefined;
      this._requestedNumReplicas = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._maximumConcurrencyAllowed = value.maximumConcurrencyAllowed;
      this._minimalConcurrencyAllowed = value.minimalConcurrencyAllowed;
      this._requestedConcurrency = value.requestedConcurrency;
      this._requestedNumReplicas = value.requestedNumReplicas;
    }
  }

  // change_request_message - computed: true, optional: false, required: false
  public get changeRequestMessage() {
    return this.getStringAttribute('change_request_message');
  }

  // change_request_state - computed: true, optional: false, required: false
  public get changeRequestState() {
    return this.getStringAttribute('change_request_state');
  }

  // current_concurrency - computed: true, optional: false, required: false
  public get currentConcurrency() {
    return this.getNumberAttribute('current_concurrency');
  }

  // current_concurrency_utilization_percentage - computed: true, optional: false, required: false
  public get currentConcurrencyUtilizationPercentage() {
    return this.getNumberAttribute('current_concurrency_utilization_percentage');
  }

  // current_num_replicas - computed: true, optional: false, required: false
  public get currentNumReplicas() {
    return this.getNumberAttribute('current_num_replicas');
  }

  // maximum_concurrency_allowed - computed: true, optional: true, required: false
  private _maximumConcurrencyAllowed?: number; 
  public get maximumConcurrencyAllowed() {
    return this.getNumberAttribute('maximum_concurrency_allowed');
  }
  public set maximumConcurrencyAllowed(value: number) {
    this._maximumConcurrencyAllowed = value;
  }
  public resetMaximumConcurrencyAllowed() {
    this._maximumConcurrencyAllowed = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maximumConcurrencyAllowedInput() {
    return this._maximumConcurrencyAllowed;
  }

  // minimal_concurrency_allowed - computed: true, optional: true, required: false
  private _minimalConcurrencyAllowed?: number; 
  public get minimalConcurrencyAllowed() {
    return this.getNumberAttribute('minimal_concurrency_allowed');
  }
  public set minimalConcurrencyAllowed(value: number) {
    this._minimalConcurrencyAllowed = value;
  }
  public resetMinimalConcurrencyAllowed() {
    this._minimalConcurrencyAllowed = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minimalConcurrencyAllowedInput() {
    return this._minimalConcurrencyAllowed;
  }

  // requested_concurrency - computed: true, optional: true, required: false
  private _requestedConcurrency?: number; 
  public get requestedConcurrency() {
    return this.getNumberAttribute('requested_concurrency');
  }
  public set requestedConcurrency(value: number) {
    this._requestedConcurrency = value;
  }
  public resetRequestedConcurrency() {
    this._requestedConcurrency = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestedConcurrencyInput() {
    return this._requestedConcurrency;
  }

  // requested_num_replicas - computed: true, optional: true, required: false
  private _requestedNumReplicas?: number; 
  public get requestedNumReplicas() {
    return this.getNumberAttribute('requested_num_replicas');
  }
  public set requestedNumReplicas(value: number) {
    this._requestedNumReplicas = value;
  }
  public resetRequestedNumReplicas() {
    this._requestedNumReplicas = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestedNumReplicasInput() {
    return this._requestedNumReplicas;
  }
}
export interface AiSearchEndpointWarnings {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#index_names AiSearchEndpoint#index_names}
  */
  readonly indexNames?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#message AiSearchEndpoint#message}
  */
  readonly message?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#status_code AiSearchEndpoint#status_code}
  */
  readonly statusCode?: string;
}

export function aiSearchEndpointWarningsToTerraform(struct?: AiSearchEndpointWarnings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    index_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.indexNames),
    message: cdktn.stringToTerraform(struct!.message),
    status_code: cdktn.stringToTerraform(struct!.statusCode),
  }
}


export function aiSearchEndpointWarningsToHclTerraform(struct?: AiSearchEndpointWarnings): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    index_names: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.indexNames),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    message: {
      value: cdktn.stringToHclTerraform(struct!.message),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    status_code: {
      value: cdktn.stringToHclTerraform(struct!.statusCode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AiSearchEndpointWarningsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): AiSearchEndpointWarnings | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._indexNames !== undefined) {
      hasAnyValues = true;
      internalValueResult.indexNames = this._indexNames;
    }
    if (this._message !== undefined) {
      hasAnyValues = true;
      internalValueResult.message = this._message;
    }
    if (this._statusCode !== undefined) {
      hasAnyValues = true;
      internalValueResult.statusCode = this._statusCode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AiSearchEndpointWarnings | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._indexNames = undefined;
      this._message = undefined;
      this._statusCode = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._indexNames = value.indexNames;
      this._message = value.message;
      this._statusCode = value.statusCode;
    }
  }

  // index_names - computed: true, optional: true, required: false
  private _indexNames?: string[]; 
  public get indexNames() {
    return this.getListAttribute('index_names');
  }
  public set indexNames(value: string[]) {
    this._indexNames = value;
  }
  public resetIndexNames() {
    this._indexNames = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get indexNamesInput() {
    return this._indexNames;
  }

  // message - computed: true, optional: true, required: false
  private _message?: string; 
  public get message() {
    return this.getStringAttribute('message');
  }
  public set message(value: string) {
    this._message = value;
  }
  public resetMessage() {
    this._message = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get messageInput() {
    return this._message;
  }

  // status_code - computed: true, optional: true, required: false
  private _statusCode?: string; 
  public get statusCode() {
    return this.getStringAttribute('status_code');
  }
  public set statusCode(value: string) {
    this._statusCode = value;
  }
  public resetStatusCode() {
    this._statusCode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusCodeInput() {
    return this._statusCode;
  }
}

export class AiSearchEndpointWarningsList extends cdktn.ComplexList {
  public internalValue? : AiSearchEndpointWarnings[] | cdktn.IResolvable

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
  public get(index: number): AiSearchEndpointWarningsOutputReference {
    return new AiSearchEndpointWarningsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint databricks_ai_search_endpoint}
*/
export class AiSearchEndpoint extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_ai_search_endpoint";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiSearchEndpoint resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiSearchEndpoint to import
  * @param importFromId The id of the existing AiSearchEndpoint that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiSearchEndpoint to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_ai_search_endpoint", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/ai_search_endpoint databricks_ai_search_endpoint} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiSearchEndpointConfig
  */
  public constructor(scope: Construct, id: string, config: AiSearchEndpointConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_ai_search_endpoint',
      terraformGeneratorMetadata: {
        providerName: 'databricks',
        providerVersion: '1.149.0',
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
    this._budgetPolicyId = config.budgetPolicyId;
    this._customTags.internalValue = config.customTags;
    this._endpointId = config.endpointId;
    this._endpointType = config.endpointType;
    this._parent = config.parent;
    this._providerConfig.internalValue = config.providerConfig;
    this._replicaCount = config.replicaCount;
    this._targetQps = config.targetQps;
    this._usagePolicyId = config.usagePolicyId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // budget_policy_id - computed: false, optional: true, required: false
  private _budgetPolicyId?: string; 
  public get budgetPolicyId() {
    return this.getStringAttribute('budget_policy_id');
  }
  public set budgetPolicyId(value: string) {
    this._budgetPolicyId = value;
  }
  public resetBudgetPolicyId() {
    this._budgetPolicyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get budgetPolicyIdInput() {
    return this._budgetPolicyId;
  }

  // create_time - computed: true, optional: false, required: false
  public get createTime() {
    return this.getStringAttribute('create_time');
  }

  // creator - computed: true, optional: false, required: false
  public get creator() {
    return this.getStringAttribute('creator');
  }

  // custom_tags - computed: false, optional: true, required: false
  private _customTags = new AiSearchEndpointCustomTagsList(this, "custom_tags", false);
  public get customTags() {
    return this._customTags;
  }
  public putCustomTags(value: AiSearchEndpointCustomTags[] | cdktn.IResolvable) {
    this._customTags.internalValue = value;
  }
  public resetCustomTags() {
    this._customTags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customTagsInput() {
    return this._customTags.internalValue;
  }

  // effective_budget_policy_id - computed: true, optional: false, required: false
  public get effectiveBudgetPolicyId() {
    return this.getStringAttribute('effective_budget_policy_id');
  }

  // endpoint_id - computed: true, optional: true, required: false
  private _endpointId?: string; 
  public get endpointId() {
    return this.getStringAttribute('endpoint_id');
  }
  public set endpointId(value: string) {
    this._endpointId = value;
  }
  public resetEndpointId() {
    this._endpointId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointIdInput() {
    return this._endpointId;
  }

  // endpoint_status - computed: true, optional: false, required: false
  private _endpointStatus = new AiSearchEndpointEndpointStatusOutputReference(this, "endpoint_status");
  public get endpointStatus() {
    return this._endpointStatus;
  }

  // endpoint_type - computed: false, optional: false, required: true
  private _endpointType?: string; 
  public get endpointType() {
    return this.getStringAttribute('endpoint_type');
  }
  public set endpointType(value: string) {
    this._endpointType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointTypeInput() {
    return this._endpointType;
  }

  // guidance - computed: true, optional: false, required: false
  private _guidance = new AiSearchEndpointGuidanceOutputReference(this, "guidance");
  public get guidance() {
    return this._guidance;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // index_count - computed: true, optional: false, required: false
  public get indexCount() {
    return this.getNumberAttribute('index_count');
  }

  // last_updated_user - computed: true, optional: false, required: false
  public get lastUpdatedUser() {
    return this.getStringAttribute('last_updated_user');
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
  private _providerConfig = new AiSearchEndpointProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: AiSearchEndpointProviderConfig) {
    this._providerConfig.internalValue = value;
  }
  public resetProviderConfig() {
    this._providerConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigInput() {
    return this._providerConfig.internalValue;
  }

  // replica_count - computed: false, optional: true, required: false
  private _replicaCount?: number; 
  public get replicaCount() {
    return this.getNumberAttribute('replica_count');
  }
  public set replicaCount(value: number) {
    this._replicaCount = value;
  }
  public resetReplicaCount() {
    this._replicaCount = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get replicaCountInput() {
    return this._replicaCount;
  }

  // scaling_info - computed: true, optional: false, required: false
  private _scalingInfo = new AiSearchEndpointScalingInfoOutputReference(this, "scaling_info");
  public get scalingInfo() {
    return this._scalingInfo;
  }

  // target_qps - computed: false, optional: true, required: false
  private _targetQps?: number; 
  public get targetQps() {
    return this.getNumberAttribute('target_qps');
  }
  public set targetQps(value: number) {
    this._targetQps = value;
  }
  public resetTargetQps() {
    this._targetQps = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetQpsInput() {
    return this._targetQps;
  }

  // throughput_info - computed: true, optional: false, required: false
  private _throughputInfo = new AiSearchEndpointThroughputInfoOutputReference(this, "throughput_info");
  public get throughputInfo() {
    return this._throughputInfo;
  }

  // update_time - computed: true, optional: false, required: false
  public get updateTime() {
    return this.getStringAttribute('update_time');
  }

  // usage_policy_id - computed: false, optional: true, required: false
  private _usagePolicyId?: string; 
  public get usagePolicyId() {
    return this.getStringAttribute('usage_policy_id');
  }
  public set usagePolicyId(value: string) {
    this._usagePolicyId = value;
  }
  public resetUsagePolicyId() {
    this._usagePolicyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usagePolicyIdInput() {
    return this._usagePolicyId;
  }

  // warnings - computed: true, optional: false, required: false
  private _warnings = new AiSearchEndpointWarningsList(this, "warnings", false);
  public get warnings() {
    return this._warnings;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      budget_policy_id: cdktn.stringToTerraform(this._budgetPolicyId),
      custom_tags: cdktn.listMapper(aiSearchEndpointCustomTagsToTerraform, false)(this._customTags.internalValue),
      endpoint_id: cdktn.stringToTerraform(this._endpointId),
      endpoint_type: cdktn.stringToTerraform(this._endpointType),
      parent: cdktn.stringToTerraform(this._parent),
      provider_config: aiSearchEndpointProviderConfigToTerraform(this._providerConfig.internalValue),
      replica_count: cdktn.numberToTerraform(this._replicaCount),
      target_qps: cdktn.numberToTerraform(this._targetQps),
      usage_policy_id: cdktn.stringToTerraform(this._usagePolicyId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      budget_policy_id: {
        value: cdktn.stringToHclTerraform(this._budgetPolicyId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      custom_tags: {
        value: cdktn.listMapperHcl(aiSearchEndpointCustomTagsToHclTerraform, false)(this._customTags.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "AiSearchEndpointCustomTagsList",
      },
      endpoint_id: {
        value: cdktn.stringToHclTerraform(this._endpointId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      endpoint_type: {
        value: cdktn.stringToHclTerraform(this._endpointType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      parent: {
        value: cdktn.stringToHclTerraform(this._parent),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_config: {
        value: aiSearchEndpointProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AiSearchEndpointProviderConfig",
      },
      replica_count: {
        value: cdktn.numberToHclTerraform(this._replicaCount),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      target_qps: {
        value: cdktn.numberToHclTerraform(this._targetQps),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      usage_policy_id: {
        value: cdktn.stringToHclTerraform(this._usagePolicyId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

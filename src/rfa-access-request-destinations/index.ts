/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface RfaAccessRequestDestinationsConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#destinations RfaAccessRequestDestinations#destinations}
  */
  readonly destinations?: RfaAccessRequestDestinationsDestinations[] | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#provider_config RfaAccessRequestDestinations#provider_config}
  */
  readonly providerConfig?: RfaAccessRequestDestinationsProviderConfig;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#securable RfaAccessRequestDestinations#securable}
  */
  readonly securable: RfaAccessRequestDestinationsSecurable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#url_configuration RfaAccessRequestDestinations#url_configuration}
  */
  readonly urlConfiguration?: RfaAccessRequestDestinationsUrlConfiguration;
}
export interface RfaAccessRequestDestinationsDestinationSourceSecurable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#full_name RfaAccessRequestDestinations#full_name}
  */
  readonly fullName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#provider_share RfaAccessRequestDestinations#provider_share}
  */
  readonly providerShare?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#type RfaAccessRequestDestinations#type}
  */
  readonly type?: string;
}

export function rfaAccessRequestDestinationsDestinationSourceSecurableToTerraform(struct?: RfaAccessRequestDestinationsDestinationSourceSecurable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    full_name: cdktn.stringToTerraform(struct!.fullName),
    provider_share: cdktn.stringToTerraform(struct!.providerShare),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function rfaAccessRequestDestinationsDestinationSourceSecurableToHclTerraform(struct?: RfaAccessRequestDestinationsDestinationSourceSecurable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    full_name: {
      value: cdktn.stringToHclTerraform(struct!.fullName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    provider_share: {
      value: cdktn.stringToHclTerraform(struct!.providerShare),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RfaAccessRequestDestinationsDestinationSourceSecurableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RfaAccessRequestDestinationsDestinationSourceSecurable | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fullName !== undefined) {
      hasAnyValues = true;
      internalValueResult.fullName = this._fullName;
    }
    if (this._providerShare !== undefined) {
      hasAnyValues = true;
      internalValueResult.providerShare = this._providerShare;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RfaAccessRequestDestinationsDestinationSourceSecurable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._fullName = undefined;
      this._providerShare = undefined;
      this._type = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._fullName = value.fullName;
      this._providerShare = value.providerShare;
      this._type = value.type;
    }
  }

  // full_name - computed: true, optional: true, required: false
  private _fullName?: string; 
  public get fullName() {
    return this.getStringAttribute('full_name');
  }
  public set fullName(value: string) {
    this._fullName = value;
  }
  public resetFullName() {
    this._fullName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fullNameInput() {
    return this._fullName;
  }

  // provider_share - computed: true, optional: true, required: false
  private _providerShare?: string; 
  public get providerShare() {
    return this.getStringAttribute('provider_share');
  }
  public set providerShare(value: string) {
    this._providerShare = value;
  }
  public resetProviderShare() {
    this._providerShare = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerShareInput() {
    return this._providerShare;
  }

  // type - computed: true, optional: true, required: false
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}
export interface RfaAccessRequestDestinationsDestinations {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#destination_id RfaAccessRequestDestinations#destination_id}
  */
  readonly destinationId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#destination_type RfaAccessRequestDestinations#destination_type}
  */
  readonly destinationType?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#special_destination RfaAccessRequestDestinations#special_destination}
  */
  readonly specialDestination?: string;
}

export function rfaAccessRequestDestinationsDestinationsToTerraform(struct?: RfaAccessRequestDestinationsDestinations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    destination_id: cdktn.stringToTerraform(struct!.destinationId),
    destination_type: cdktn.stringToTerraform(struct!.destinationType),
    special_destination: cdktn.stringToTerraform(struct!.specialDestination),
  }
}


export function rfaAccessRequestDestinationsDestinationsToHclTerraform(struct?: RfaAccessRequestDestinationsDestinations | cdktn.IResolvable): any {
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
    destination_type: {
      value: cdktn.stringToHclTerraform(struct!.destinationType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    special_destination: {
      value: cdktn.stringToHclTerraform(struct!.specialDestination),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RfaAccessRequestDestinationsDestinationsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): RfaAccessRequestDestinationsDestinations | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._destinationId !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinationId = this._destinationId;
    }
    if (this._destinationType !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinationType = this._destinationType;
    }
    if (this._specialDestination !== undefined) {
      hasAnyValues = true;
      internalValueResult.specialDestination = this._specialDestination;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RfaAccessRequestDestinationsDestinations | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._destinationId = undefined;
      this._destinationType = undefined;
      this._specialDestination = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._destinationId = value.destinationId;
      this._destinationType = value.destinationType;
      this._specialDestination = value.specialDestination;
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

  // destination_type - computed: false, optional: true, required: false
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

  // special_destination - computed: false, optional: true, required: false
  private _specialDestination?: string; 
  public get specialDestination() {
    return this.getStringAttribute('special_destination');
  }
  public set specialDestination(value: string) {
    this._specialDestination = value;
  }
  public resetSpecialDestination() {
    this._specialDestination = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get specialDestinationInput() {
    return this._specialDestination;
  }
}

export class RfaAccessRequestDestinationsDestinationsList extends cdktn.ComplexList {
  public internalValue? : RfaAccessRequestDestinationsDestinations[] | cdktn.IResolvable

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
  public get(index: number): RfaAccessRequestDestinationsDestinationsOutputReference {
    return new RfaAccessRequestDestinationsDestinationsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface RfaAccessRequestDestinationsProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#workspace_id RfaAccessRequestDestinations#workspace_id}
  */
  readonly workspaceId?: string;
}

export function rfaAccessRequestDestinationsProviderConfigToTerraform(struct?: RfaAccessRequestDestinationsProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function rfaAccessRequestDestinationsProviderConfigToHclTerraform(struct?: RfaAccessRequestDestinationsProviderConfig | cdktn.IResolvable): any {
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

export class RfaAccessRequestDestinationsProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RfaAccessRequestDestinationsProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: RfaAccessRequestDestinationsProviderConfig | cdktn.IResolvable | undefined) {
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
export interface RfaAccessRequestDestinationsSecurable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#full_name RfaAccessRequestDestinations#full_name}
  */
  readonly fullName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#provider_share RfaAccessRequestDestinations#provider_share}
  */
  readonly providerShare?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#type RfaAccessRequestDestinations#type}
  */
  readonly type?: string;
}

export function rfaAccessRequestDestinationsSecurableToTerraform(struct?: RfaAccessRequestDestinationsSecurable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    full_name: cdktn.stringToTerraform(struct!.fullName),
    provider_share: cdktn.stringToTerraform(struct!.providerShare),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function rfaAccessRequestDestinationsSecurableToHclTerraform(struct?: RfaAccessRequestDestinationsSecurable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    full_name: {
      value: cdktn.stringToHclTerraform(struct!.fullName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    provider_share: {
      value: cdktn.stringToHclTerraform(struct!.providerShare),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RfaAccessRequestDestinationsSecurableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RfaAccessRequestDestinationsSecurable | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._fullName !== undefined) {
      hasAnyValues = true;
      internalValueResult.fullName = this._fullName;
    }
    if (this._providerShare !== undefined) {
      hasAnyValues = true;
      internalValueResult.providerShare = this._providerShare;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RfaAccessRequestDestinationsSecurable | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._fullName = undefined;
      this._providerShare = undefined;
      this._type = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._fullName = value.fullName;
      this._providerShare = value.providerShare;
      this._type = value.type;
    }
  }

  // full_name - computed: false, optional: true, required: false
  private _fullName?: string; 
  public get fullName() {
    return this.getStringAttribute('full_name');
  }
  public set fullName(value: string) {
    this._fullName = value;
  }
  public resetFullName() {
    this._fullName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fullNameInput() {
    return this._fullName;
  }

  // provider_share - computed: false, optional: true, required: false
  private _providerShare?: string; 
  public get providerShare() {
    return this.getStringAttribute('provider_share');
  }
  public set providerShare(value: string) {
    this._providerShare = value;
  }
  public resetProviderShare() {
    this._providerShare = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerShareInput() {
    return this._providerShare;
  }

  // type - computed: false, optional: true, required: false
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}
export interface RfaAccessRequestDestinationsUrlConfiguration {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#dynamic_url RfaAccessRequestDestinations#dynamic_url}
  */
  readonly dynamicUrl?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#redirect_url RfaAccessRequestDestinations#redirect_url}
  */
  readonly redirectUrl?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#syntax_version RfaAccessRequestDestinations#syntax_version}
  */
  readonly syntaxVersion?: number;
}

export function rfaAccessRequestDestinationsUrlConfigurationToTerraform(struct?: RfaAccessRequestDestinationsUrlConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    dynamic_url: cdktn.stringToTerraform(struct!.dynamicUrl),
    redirect_url: cdktn.stringToTerraform(struct!.redirectUrl),
    syntax_version: cdktn.numberToTerraform(struct!.syntaxVersion),
  }
}


export function rfaAccessRequestDestinationsUrlConfigurationToHclTerraform(struct?: RfaAccessRequestDestinationsUrlConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    dynamic_url: {
      value: cdktn.stringToHclTerraform(struct!.dynamicUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    redirect_url: {
      value: cdktn.stringToHclTerraform(struct!.redirectUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    syntax_version: {
      value: cdktn.numberToHclTerraform(struct!.syntaxVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RfaAccessRequestDestinationsUrlConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RfaAccessRequestDestinationsUrlConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._dynamicUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.dynamicUrl = this._dynamicUrl;
    }
    if (this._redirectUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.redirectUrl = this._redirectUrl;
    }
    if (this._syntaxVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.syntaxVersion = this._syntaxVersion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RfaAccessRequestDestinationsUrlConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._dynamicUrl = undefined;
      this._redirectUrl = undefined;
      this._syntaxVersion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._dynamicUrl = value.dynamicUrl;
      this._redirectUrl = value.redirectUrl;
      this._syntaxVersion = value.syntaxVersion;
    }
  }

  // dynamic_url - computed: false, optional: true, required: false
  private _dynamicUrl?: string; 
  public get dynamicUrl() {
    return this.getStringAttribute('dynamic_url');
  }
  public set dynamicUrl(value: string) {
    this._dynamicUrl = value;
  }
  public resetDynamicUrl() {
    this._dynamicUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dynamicUrlInput() {
    return this._dynamicUrl;
  }

  // redirect_url - computed: false, optional: true, required: false
  private _redirectUrl?: string; 
  public get redirectUrl() {
    return this.getStringAttribute('redirect_url');
  }
  public set redirectUrl(value: string) {
    this._redirectUrl = value;
  }
  public resetRedirectUrl() {
    this._redirectUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get redirectUrlInput() {
    return this._redirectUrl;
  }

  // syntax_version - computed: false, optional: true, required: false
  private _syntaxVersion?: number; 
  public get syntaxVersion() {
    return this.getNumberAttribute('syntax_version');
  }
  public set syntaxVersion(value: number) {
    this._syntaxVersion = value;
  }
  public resetSyntaxVersion() {
    this._syntaxVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get syntaxVersionInput() {
    return this._syntaxVersion;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations databricks_rfa_access_request_destinations}
*/
export class RfaAccessRequestDestinations extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_rfa_access_request_destinations";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a RfaAccessRequestDestinations resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the RfaAccessRequestDestinations to import
  * @param importFromId The id of the existing RfaAccessRequestDestinations that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the RfaAccessRequestDestinations to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_rfa_access_request_destinations", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/rfa_access_request_destinations databricks_rfa_access_request_destinations} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options RfaAccessRequestDestinationsConfig
  */
  public constructor(scope: Construct, id: string, config: RfaAccessRequestDestinationsConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_rfa_access_request_destinations',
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
    this._destinations.internalValue = config.destinations;
    this._providerConfig.internalValue = config.providerConfig;
    this._securable.internalValue = config.securable;
    this._urlConfiguration.internalValue = config.urlConfiguration;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // are_any_destinations_hidden - computed: true, optional: false, required: false
  public get areAnyDestinationsHidden() {
    return this.getBooleanAttribute('are_any_destinations_hidden');
  }

  // destination_source_securable - computed: true, optional: false, required: false
  private _destinationSourceSecurable = new RfaAccessRequestDestinationsDestinationSourceSecurableOutputReference(this, "destination_source_securable");
  public get destinationSourceSecurable() {
    return this._destinationSourceSecurable;
  }

  // destinations - computed: false, optional: true, required: false
  private _destinations = new RfaAccessRequestDestinationsDestinationsList(this, "destinations", true);
  public get destinations() {
    return this._destinations;
  }
  public putDestinations(value: RfaAccessRequestDestinationsDestinations[] | cdktn.IResolvable) {
    this._destinations.internalValue = value;
  }
  public resetDestinations() {
    this._destinations.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get destinationsInput() {
    return this._destinations.internalValue;
  }

  // full_name - computed: true, optional: false, required: false
  public get fullName() {
    return this.getStringAttribute('full_name');
  }

  // provider_config - computed: true, optional: true, required: false
  private _providerConfig = new RfaAccessRequestDestinationsProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: RfaAccessRequestDestinationsProviderConfig) {
    this._providerConfig.internalValue = value;
  }
  public resetProviderConfig() {
    this._providerConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigInput() {
    return this._providerConfig.internalValue;
  }

  // securable - computed: false, optional: false, required: true
  private _securable = new RfaAccessRequestDestinationsSecurableOutputReference(this, "securable");
  public get securable() {
    return this._securable;
  }
  public putSecurable(value: RfaAccessRequestDestinationsSecurable) {
    this._securable.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get securableInput() {
    return this._securable.internalValue;
  }

  // securable_type - computed: true, optional: false, required: false
  public get securableType() {
    return this.getStringAttribute('securable_type');
  }

  // url_configuration - computed: false, optional: true, required: false
  private _urlConfiguration = new RfaAccessRequestDestinationsUrlConfigurationOutputReference(this, "url_configuration");
  public get urlConfiguration() {
    return this._urlConfiguration;
  }
  public putUrlConfiguration(value: RfaAccessRequestDestinationsUrlConfiguration) {
    this._urlConfiguration.internalValue = value;
  }
  public resetUrlConfiguration() {
    this._urlConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get urlConfigurationInput() {
    return this._urlConfiguration.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      destinations: cdktn.listMapper(rfaAccessRequestDestinationsDestinationsToTerraform, false)(this._destinations.internalValue),
      provider_config: rfaAccessRequestDestinationsProviderConfigToTerraform(this._providerConfig.internalValue),
      securable: rfaAccessRequestDestinationsSecurableToTerraform(this._securable.internalValue),
      url_configuration: rfaAccessRequestDestinationsUrlConfigurationToTerraform(this._urlConfiguration.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      destinations: {
        value: cdktn.listMapperHcl(rfaAccessRequestDestinationsDestinationsToHclTerraform, false)(this._destinations.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "RfaAccessRequestDestinationsDestinationsList",
      },
      provider_config: {
        value: rfaAccessRequestDestinationsProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "RfaAccessRequestDestinationsProviderConfig",
      },
      securable: {
        value: rfaAccessRequestDestinationsSecurableToHclTerraform(this._securable.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "RfaAccessRequestDestinationsSecurable",
      },
      url_configuration: {
        value: rfaAccessRequestDestinationsUrlConfigurationToHclTerraform(this._urlConfiguration.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "RfaAccessRequestDestinationsUrlConfiguration",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

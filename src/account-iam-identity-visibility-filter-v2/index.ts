/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AccountIamIdentityVisibilityFilterV2Config extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#exact AccountIamIdentityVisibilityFilterV2#exact}
  */
  readonly exact?: AccountIamIdentityVisibilityFilterV2Exact;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}
  */
  readonly identityVisibilityFilterId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#parent AccountIamIdentityVisibilityFilterV2#parent}
  */
  readonly parent: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#prefix AccountIamIdentityVisibilityFilterV2#prefix}
  */
  readonly prefix?: AccountIamIdentityVisibilityFilterV2Prefix;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#principal_type AccountIamIdentityVisibilityFilterV2#principal_type}
  */
  readonly principalType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#regex AccountIamIdentityVisibilityFilterV2#regex}
  */
  readonly regex?: AccountIamIdentityVisibilityFilterV2Regex;
}
export interface AccountIamIdentityVisibilityFilterV2Exact {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#external_id AccountIamIdentityVisibilityFilterV2#external_id}
  */
  readonly externalId: string;
}

export function accountIamIdentityVisibilityFilterV2ExactToTerraform(struct?: AccountIamIdentityVisibilityFilterV2Exact | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    external_id: cdktn.stringToTerraform(struct!.externalId),
  }
}


export function accountIamIdentityVisibilityFilterV2ExactToHclTerraform(struct?: AccountIamIdentityVisibilityFilterV2Exact | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    external_id: {
      value: cdktn.stringToHclTerraform(struct!.externalId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AccountIamIdentityVisibilityFilterV2ExactOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AccountIamIdentityVisibilityFilterV2Exact | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._externalId !== undefined) {
      hasAnyValues = true;
      internalValueResult.externalId = this._externalId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AccountIamIdentityVisibilityFilterV2Exact | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._externalId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._externalId = value.externalId;
    }
  }

  // external_id - computed: false, optional: false, required: true
  private _externalId?: string; 
  public get externalId() {
    return this.getStringAttribute('external_id');
  }
  public set externalId(value: string) {
    this._externalId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get externalIdInput() {
    return this._externalId;
  }
}
export interface AccountIamIdentityVisibilityFilterV2Prefix {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix AccountIamIdentityVisibilityFilterV2#display_name_prefix}
  */
  readonly displayNamePrefix: string;
}

export function accountIamIdentityVisibilityFilterV2PrefixToTerraform(struct?: AccountIamIdentityVisibilityFilterV2Prefix | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name_prefix: cdktn.stringToTerraform(struct!.displayNamePrefix),
  }
}


export function accountIamIdentityVisibilityFilterV2PrefixToHclTerraform(struct?: AccountIamIdentityVisibilityFilterV2Prefix | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    display_name_prefix: {
      value: cdktn.stringToHclTerraform(struct!.displayNamePrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AccountIamIdentityVisibilityFilterV2PrefixOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AccountIamIdentityVisibilityFilterV2Prefix | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayNamePrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayNamePrefix = this._displayNamePrefix;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AccountIamIdentityVisibilityFilterV2Prefix | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._displayNamePrefix = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._displayNamePrefix = value.displayNamePrefix;
    }
  }

  // display_name_prefix - computed: false, optional: false, required: true
  private _displayNamePrefix?: string; 
  public get displayNamePrefix() {
    return this.getStringAttribute('display_name_prefix');
  }
  public set displayNamePrefix(value: string) {
    this._displayNamePrefix = value;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNamePrefixInput() {
    return this._displayNamePrefix;
  }
}
export interface AccountIamIdentityVisibilityFilterV2Regex {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex AccountIamIdentityVisibilityFilterV2#display_name_regex}
  */
  readonly displayNameRegex: string;
}

export function accountIamIdentityVisibilityFilterV2RegexToTerraform(struct?: AccountIamIdentityVisibilityFilterV2Regex | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name_regex: cdktn.stringToTerraform(struct!.displayNameRegex),
  }
}


export function accountIamIdentityVisibilityFilterV2RegexToHclTerraform(struct?: AccountIamIdentityVisibilityFilterV2Regex | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    display_name_regex: {
      value: cdktn.stringToHclTerraform(struct!.displayNameRegex),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AccountIamIdentityVisibilityFilterV2RegexOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AccountIamIdentityVisibilityFilterV2Regex | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayNameRegex !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayNameRegex = this._displayNameRegex;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AccountIamIdentityVisibilityFilterV2Regex | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._displayNameRegex = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._displayNameRegex = value.displayNameRegex;
    }
  }

  // display_name_regex - computed: false, optional: false, required: true
  private _displayNameRegex?: string; 
  public get displayNameRegex() {
    return this.getStringAttribute('display_name_regex');
  }
  public set displayNameRegex(value: string) {
    this._displayNameRegex = value;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNameRegexInput() {
    return this._displayNameRegex;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2 databricks_account_iam_identity_visibility_filter_v2}
*/
export class AccountIamIdentityVisibilityFilterV2 extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_account_iam_identity_visibility_filter_v2";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AccountIamIdentityVisibilityFilterV2 to import
  * @param importFromId The id of the existing AccountIamIdentityVisibilityFilterV2 that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AccountIamIdentityVisibilityFilterV2 to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_account_iam_identity_visibility_filter_v2", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/resources/account_iam_identity_visibility_filter_v2 databricks_account_iam_identity_visibility_filter_v2} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AccountIamIdentityVisibilityFilterV2Config
  */
  public constructor(scope: Construct, id: string, config: AccountIamIdentityVisibilityFilterV2Config) {
    super(scope, id, {
      terraformResourceType: 'databricks_account_iam_identity_visibility_filter_v2',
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
    this._exact.internalValue = config.exact;
    this._identityVisibilityFilterId = config.identityVisibilityFilterId;
    this._parent = config.parent;
    this._prefix.internalValue = config.prefix;
    this._principalType = config.principalType;
    this._regex.internalValue = config.regex;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // exact - computed: false, optional: true, required: false
  private _exact = new AccountIamIdentityVisibilityFilterV2ExactOutputReference(this, "exact");
  public get exact() {
    return this._exact;
  }
  public putExact(value: AccountIamIdentityVisibilityFilterV2Exact) {
    this._exact.internalValue = value;
  }
  public resetExact() {
    this._exact.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get exactInput() {
    return this._exact.internalValue;
  }

  // identity_visibility_filter_id - computed: true, optional: true, required: false
  private _identityVisibilityFilterId?: string; 
  public get identityVisibilityFilterId() {
    return this.getStringAttribute('identity_visibility_filter_id');
  }
  public set identityVisibilityFilterId(value: string) {
    this._identityVisibilityFilterId = value;
  }
  public resetIdentityVisibilityFilterId() {
    this._identityVisibilityFilterId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityVisibilityFilterIdInput() {
    return this._identityVisibilityFilterId;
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

  // prefix - computed: false, optional: true, required: false
  private _prefix = new AccountIamIdentityVisibilityFilterV2PrefixOutputReference(this, "prefix");
  public get prefix() {
    return this._prefix;
  }
  public putPrefix(value: AccountIamIdentityVisibilityFilterV2Prefix) {
    this._prefix.internalValue = value;
  }
  public resetPrefix() {
    this._prefix.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get prefixInput() {
    return this._prefix.internalValue;
  }

  // principal_type - computed: false, optional: false, required: true
  private _principalType?: string; 
  public get principalType() {
    return this.getStringAttribute('principal_type');
  }
  public set principalType(value: string) {
    this._principalType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get principalTypeInput() {
    return this._principalType;
  }

  // regex - computed: false, optional: true, required: false
  private _regex = new AccountIamIdentityVisibilityFilterV2RegexOutputReference(this, "regex");
  public get regex() {
    return this._regex;
  }
  public putRegex(value: AccountIamIdentityVisibilityFilterV2Regex) {
    this._regex.internalValue = value;
  }
  public resetRegex() {
    this._regex.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regexInput() {
    return this._regex.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      exact: accountIamIdentityVisibilityFilterV2ExactToTerraform(this._exact.internalValue),
      identity_visibility_filter_id: cdktn.stringToTerraform(this._identityVisibilityFilterId),
      parent: cdktn.stringToTerraform(this._parent),
      prefix: accountIamIdentityVisibilityFilterV2PrefixToTerraform(this._prefix.internalValue),
      principal_type: cdktn.stringToTerraform(this._principalType),
      regex: accountIamIdentityVisibilityFilterV2RegexToTerraform(this._regex.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      exact: {
        value: accountIamIdentityVisibilityFilterV2ExactToHclTerraform(this._exact.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AccountIamIdentityVisibilityFilterV2Exact",
      },
      identity_visibility_filter_id: {
        value: cdktn.stringToHclTerraform(this._identityVisibilityFilterId),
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
      prefix: {
        value: accountIamIdentityVisibilityFilterV2PrefixToHclTerraform(this._prefix.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AccountIamIdentityVisibilityFilterV2Prefix",
      },
      principal_type: {
        value: cdktn.stringToHclTerraform(this._principalType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      regex: {
        value: accountIamIdentityVisibilityFilterV2RegexToHclTerraform(this._regex.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AccountIamIdentityVisibilityFilterV2Regex",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

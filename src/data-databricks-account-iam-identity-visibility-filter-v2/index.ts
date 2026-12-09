/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataDatabricksAccountIamIdentityVisibilityFilterV2Config extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2#name DataDatabricksAccountIamIdentityVisibilityFilterV2#name}
  */
  readonly name: string;
}
export interface DataDatabricksAccountIamIdentityVisibilityFilterV2Exact {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2#external_id DataDatabricksAccountIamIdentityVisibilityFilterV2#external_id}
  */
  readonly externalId: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFilterV2ExactToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFilterV2Exact): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    external_id: cdktn.stringToTerraform(struct!.externalId),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFilterV2ExactToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFilterV2Exact): any {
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

export class DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFilterV2Exact | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._externalId !== undefined) {
      hasAnyValues = true;
      internalValueResult.externalId = this._externalId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFilterV2Exact | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._externalId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._externalId = value.externalId;
    }
  }

  // external_id - computed: true, optional: false, required: true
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
export interface DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_prefix DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_prefix}
  */
  readonly displayNamePrefix: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFilterV2PrefixToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name_prefix: cdktn.stringToTerraform(struct!.displayNamePrefix),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFilterV2PrefixToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix): any {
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

export class DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayNamePrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayNamePrefix = this._displayNamePrefix;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._displayNamePrefix = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._displayNamePrefix = value.displayNamePrefix;
    }
  }

  // display_name_prefix - computed: true, optional: false, required: true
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
export interface DataDatabricksAccountIamIdentityVisibilityFilterV2Regex {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_regex DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_regex}
  */
  readonly displayNameRegex: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFilterV2RegexToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFilterV2Regex): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name_regex: cdktn.stringToTerraform(struct!.displayNameRegex),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFilterV2RegexToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFilterV2Regex): any {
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

export class DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFilterV2Regex | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayNameRegex !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayNameRegex = this._displayNameRegex;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFilterV2Regex | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._displayNameRegex = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._displayNameRegex = value.displayNameRegex;
    }
  }

  // display_name_regex - computed: true, optional: false, required: true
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
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2 databricks_account_iam_identity_visibility_filter_v2}
*/
export class DataDatabricksAccountIamIdentityVisibilityFilterV2 extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_account_iam_identity_visibility_filter_v2";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFilterV2 to import
  * @param importFromId The id of the existing DataDatabricksAccountIamIdentityVisibilityFilterV2 that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFilterV2 to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_account_iam_identity_visibility_filter_v2", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filter_v2 databricks_account_iam_identity_visibility_filter_v2} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataDatabricksAccountIamIdentityVisibilityFilterV2Config
  */
  public constructor(scope: Construct, id: string, config: DataDatabricksAccountIamIdentityVisibilityFilterV2Config) {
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
    this._name = config.name;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // exact - computed: true, optional: false, required: false
  private _exact = new DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference(this, "exact");
  public get exact() {
    return this._exact;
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

  // prefix - computed: true, optional: false, required: false
  private _prefix = new DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference(this, "prefix");
  public get prefix() {
    return this._prefix;
  }

  // principal_type - computed: true, optional: false, required: false
  public get principalType() {
    return this.getStringAttribute('principal_type');
  }

  // regex - computed: true, optional: false, required: false
  private _regex = new DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference(this, "regex");
  public get regex() {
    return this._regex;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      name: cdktn.stringToTerraform(this._name),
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

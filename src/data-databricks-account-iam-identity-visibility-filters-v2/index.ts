/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataDatabricksAccountIamIdentityVisibilityFiltersV2Config extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}
  */
  readonly pageSize?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#parent DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}
  */
  readonly parent: string;
}
export interface DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}
  */
  readonly externalId: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    external_id: cdktn.stringToTerraform(struct!.externalId),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact): any {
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

export class DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._externalId !== undefined) {
      hasAnyValues = true;
      internalValueResult.externalId = this._externalId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact | undefined) {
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
export interface DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}
  */
  readonly displayNamePrefix: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name_prefix: cdktn.stringToTerraform(struct!.displayNamePrefix),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix): any {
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

export class DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayNamePrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayNamePrefix = this._displayNamePrefix;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix | undefined) {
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
export interface DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}
  */
  readonly displayNameRegex: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name_regex: cdktn.stringToTerraform(struct!.displayNameRegex),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex): any {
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

export class DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayNameRegex !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayNameRegex = this._displayNameRegex;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex | undefined) {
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
export interface DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#name DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}
  */
  readonly name: string;
}

export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersToTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
  }
}


export function dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersToHclTerraform(struct?: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._name = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._name = value.name;
    }
  }

  // exact - computed: true, optional: false, required: false
  private _exact = new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference(this, "exact");
  public get exact() {
    return this._exact;
  }

  // name - computed: true, optional: false, required: true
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
  private _prefix = new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference(this, "prefix");
  public get prefix() {
    return this._prefix;
  }

  // principal_type - computed: true, optional: false, required: false
  public get principalType() {
    return this.getStringAttribute('principal_type');
  }

  // regex - computed: true, optional: false, required: false
  private _regex = new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference(this, "regex");
  public get regex() {
    return this._regex;
  }
}

export class DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference {
    return new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2 databricks_account_iam_identity_visibility_filters_v2}
*/
export class DataDatabricksAccountIamIdentityVisibilityFiltersV2 extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_account_iam_identity_visibility_filters_v2";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import
  * @param importFromId The id of the existing DataDatabricksAccountIamIdentityVisibilityFiltersV2 that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_account_iam_identity_visibility_filters_v2", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/account_iam_identity_visibility_filters_v2 databricks_account_iam_identity_visibility_filters_v2} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataDatabricksAccountIamIdentityVisibilityFiltersV2Config
  */
  public constructor(scope: Construct, id: string, config: DataDatabricksAccountIamIdentityVisibilityFiltersV2Config) {
    super(scope, id, {
      terraformResourceType: 'databricks_account_iam_identity_visibility_filters_v2',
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
    this._pageSize = config.pageSize;
    this._parent = config.parent;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // identity_visibility_filters - computed: true, optional: false, required: false
  private _identityVisibilityFilters = new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList(this, "identity_visibility_filters", false);
  public get identityVisibilityFilters() {
    return this._identityVisibilityFilters;
  }

  // page_size - computed: false, optional: true, required: false
  private _pageSize?: number; 
  public get pageSize() {
    return this.getNumberAttribute('page_size');
  }
  public set pageSize(value: number) {
    this._pageSize = value;
  }
  public resetPageSize() {
    this._pageSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pageSizeInput() {
    return this._pageSize;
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      page_size: cdktn.numberToTerraform(this._pageSize),
      parent: cdktn.stringToTerraform(this._parent),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      page_size: {
        value: cdktn.numberToHclTerraform(this._pageSize),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      parent: {
        value: cdktn.stringToHclTerraform(this._parent),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

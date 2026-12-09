/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataDatabricksPolicyInfosConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#include_inherited DataDatabricksPolicyInfos#include_inherited}
  */
  readonly includeInherited?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#max_results DataDatabricksPolicyInfos#max_results}
  */
  readonly maxResults?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#on_securable_fullname DataDatabricksPolicyInfos#on_securable_fullname}
  */
  readonly onSecurableFullname: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#on_securable_type DataDatabricksPolicyInfos#on_securable_type}
  */
  readonly onSecurableType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#provider_config DataDatabricksPolicyInfos#provider_config}
  */
  readonly providerConfig?: DataDatabricksPolicyInfosProviderConfig;
}
export interface DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#column_alias DataDatabricksPolicyInfos#column_alias}
  */
  readonly columnAlias: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_key DataDatabricksPolicyInfos#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_alias: cdktn.stringToTerraform(struct!.columnAlias),
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column_alias: {
      value: cdktn.stringToHclTerraform(struct!.columnAlias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tag_key: {
      value: cdktn.stringToHclTerraform(struct!.tagKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._columnAlias !== undefined) {
      hasAnyValues = true;
      internalValueResult.columnAlias = this._columnAlias;
    }
    if (this._tagKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagKey = this._tagKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._columnAlias = undefined;
      this._tagKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._columnAlias = value.columnAlias;
      this._tagKey = value.tagKey;
    }
  }

  // column_alias - computed: true, optional: false, required: true
  private _columnAlias?: string; 
  public get columnAlias() {
    return this.getStringAttribute('column_alias');
  }
  public set columnAlias(value: string) {
    this._columnAlias = value;
  }
  // Temporarily expose input value. Use with caution.
  public get columnAliasInput() {
    return this._columnAlias;
  }

  // tag_key - computed: true, optional: false, required: true
  private _tagKey?: string; 
  public get tagKey() {
    return this.getStringAttribute('tag_key');
  }
  public set tagKey(value: string) {
    this._tagKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tagKeyInput() {
    return this._tagKey;
  }
}
export interface DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_key DataDatabricksPolicyInfos#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_key: {
      value: cdktn.stringToHclTerraform(struct!.tagKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._tagKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagKey = this._tagKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._tagKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._tagKey = value.tagKey;
    }
  }

  // tag_key - computed: true, optional: false, required: true
  private _tagKey?: string; 
  public get tagKey() {
    return this.getStringAttribute('tag_key');
  }
  public set tagKey(value: string) {
    this._tagKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tagKeyInput() {
    return this._tagKey;
  }
}
export interface DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#column_tag_value DataDatabricksPolicyInfos#column_tag_value}
  */
  readonly columnTagValue?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_value DataDatabricksPolicyInfos#tag_value}
  */
  readonly tagValue?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue;
}

export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionToTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_tag_value: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct!.columnTagValue),
    tag_value: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct!.tagValue),
  }
}


export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column_tag_value: {
      value: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct!.columnTagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue",
    },
    tag_value: {
      value: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct!.tagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._columnTagValue?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.columnTagValue = this._columnTagValue?.internalValue;
    }
    if (this._tagValue?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagValue = this._tagValue?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._columnTagValue.internalValue = undefined;
      this._tagValue.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._columnTagValue.internalValue = value.columnTagValue;
      this._tagValue.internalValue = value.tagValue;
    }
  }

  // column_tag_value - computed: true, optional: true, required: false
  private _columnTagValue = new DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference(this, "column_tag_value");
  public get columnTagValue() {
    return this._columnTagValue;
  }
  public putColumnTagValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue) {
    this._columnTagValue.internalValue = value;
  }
  public resetColumnTagValue() {
    this._columnTagValue.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get columnTagValueInput() {
    return this._columnTagValue.internalValue;
  }

  // tag_value - computed: true, optional: true, required: false
  private _tagValue = new DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference(this, "tag_value");
  public get tagValue() {
    return this._tagValue;
  }
  public putTagValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue) {
    this._tagValue.internalValue = value;
  }
  public resetTagValue() {
    this._tagValue.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagValueInput() {
    return this._tagValue.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_introspection DataDatabricksPolicyInfos#tag_introspection}
  */
  readonly tagIntrospection?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection;
}

export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionToTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_introspection: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionToTerraform(struct!.tagIntrospection),
  }
}


export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_introspection: {
      value: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct!.tagIntrospection),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._tagIntrospection?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagIntrospection = this._tagIntrospection?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._tagIntrospection.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._tagIntrospection.internalValue = value.tagIntrospection;
    }
  }

  // tag_introspection - computed: true, optional: true, required: false
  private _tagIntrospection = new DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospectionOutputReference(this, "tag_introspection");
  public get tagIntrospection() {
    return this._tagIntrospection;
  }
  public putTagIntrospection(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionTagIntrospection) {
    this._tagIntrospection.internalValue = value;
  }
  public resetTagIntrospection() {
    this._tagIntrospection.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagIntrospectionInput() {
    return this._tagIntrospection.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesColumnMaskUsing {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#alias DataDatabricksPolicyInfos#alias}
  */
  readonly alias?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#constant DataDatabricksPolicyInfos#constant}
  */
  readonly constant?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#function_arg_expression DataDatabricksPolicyInfos#function_arg_expression}
  */
  readonly functionArgExpression?: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression;
}

export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingToTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsing | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    constant: cdktn.stringToTerraform(struct!.constant),
    function_arg_expression: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionToTerraform(struct!.functionArgExpression),
  }
}


export function dataDatabricksPolicyInfosPoliciesColumnMaskUsingToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMaskUsing | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alias: {
      value: cdktn.stringToHclTerraform(struct!.alias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    constant: {
      value: cdktn.stringToHclTerraform(struct!.constant),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    function_arg_expression: {
      value: dataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionToHclTerraform(struct!.functionArgExpression),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskUsingOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfosPoliciesColumnMaskUsing | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alias !== undefined) {
      hasAnyValues = true;
      internalValueResult.alias = this._alias;
    }
    if (this._constant !== undefined) {
      hasAnyValues = true;
      internalValueResult.constant = this._constant;
    }
    if (this._functionArgExpression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.functionArgExpression = this._functionArgExpression?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsing | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._alias = undefined;
      this._constant = undefined;
      this._functionArgExpression.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._alias = value.alias;
      this._constant = value.constant;
      this._functionArgExpression.internalValue = value.functionArgExpression;
    }
  }

  // alias - computed: true, optional: true, required: false
  private _alias?: string; 
  public get alias() {
    return this.getStringAttribute('alias');
  }
  public set alias(value: string) {
    this._alias = value;
  }
  public resetAlias() {
    this._alias = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aliasInput() {
    return this._alias;
  }

  // constant - computed: true, optional: true, required: false
  private _constant?: string; 
  public get constant() {
    return this.getStringAttribute('constant');
  }
  public set constant(value: string) {
    this._constant = value;
  }
  public resetConstant() {
    this._constant = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get constantInput() {
    return this._constant;
  }

  // function_arg_expression - computed: true, optional: true, required: false
  private _functionArgExpression = new DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpressionOutputReference(this, "function_arg_expression");
  public get functionArgExpression() {
    return this._functionArgExpression;
  }
  public putFunctionArgExpression(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsingFunctionArgExpression) {
    this._functionArgExpression.internalValue = value;
  }
  public resetFunctionArgExpression() {
    this._functionArgExpression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get functionArgExpressionInput() {
    return this._functionArgExpression.internalValue;
  }
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskUsingList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfosPoliciesColumnMaskUsing[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfosPoliciesColumnMaskUsingOutputReference {
    return new DataDatabricksPolicyInfosPoliciesColumnMaskUsingOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfosPoliciesColumnMask {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#function_name DataDatabricksPolicyInfos#function_name}
  */
  readonly functionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#on_column DataDatabricksPolicyInfos#on_column}
  */
  readonly onColumn: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#using DataDatabricksPolicyInfos#using}
  */
  readonly using?: DataDatabricksPolicyInfosPoliciesColumnMaskUsing[] | cdktn.IResolvable;
}

export function dataDatabricksPolicyInfosPoliciesColumnMaskToTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMask): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    function_name: cdktn.stringToTerraform(struct!.functionName),
    on_column: cdktn.stringToTerraform(struct!.onColumn),
    using: cdktn.listMapper(dataDatabricksPolicyInfosPoliciesColumnMaskUsingToTerraform, false)(struct!.using),
  }
}


export function dataDatabricksPolicyInfosPoliciesColumnMaskToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesColumnMask): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    function_name: {
      value: cdktn.stringToHclTerraform(struct!.functionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    on_column: {
      value: cdktn.stringToHclTerraform(struct!.onColumn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    using: {
      value: cdktn.listMapperHcl(dataDatabricksPolicyInfosPoliciesColumnMaskUsingToHclTerraform, false)(struct!.using),
      isBlock: true,
      type: "list",
      storageClassType: "DataDatabricksPolicyInfosPoliciesColumnMaskUsingList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesColumnMaskOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesColumnMask | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._functionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.functionName = this._functionName;
    }
    if (this._onColumn !== undefined) {
      hasAnyValues = true;
      internalValueResult.onColumn = this._onColumn;
    }
    if (this._using?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.using = this._using?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesColumnMask | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._functionName = undefined;
      this._onColumn = undefined;
      this._using.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._functionName = value.functionName;
      this._onColumn = value.onColumn;
      this._using.internalValue = value.using;
    }
  }

  // function_name - computed: true, optional: false, required: true
  private _functionName?: string; 
  public get functionName() {
    return this.getStringAttribute('function_name');
  }
  public set functionName(value: string) {
    this._functionName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get functionNameInput() {
    return this._functionName;
  }

  // on_column - computed: true, optional: false, required: true
  private _onColumn?: string; 
  public get onColumn() {
    return this.getStringAttribute('on_column');
  }
  public set onColumn(value: string) {
    this._onColumn = value;
  }
  // Temporarily expose input value. Use with caution.
  public get onColumnInput() {
    return this._onColumn;
  }

  // using - computed: true, optional: true, required: false
  private _using = new DataDatabricksPolicyInfosPoliciesColumnMaskUsingList(this, "using", false);
  public get using() {
    return this._using;
  }
  public putUsing(value: DataDatabricksPolicyInfosPoliciesColumnMaskUsing[] | cdktn.IResolvable) {
    this._using.internalValue = value;
  }
  public resetUsing() {
    this._using.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usingInput() {
    return this._using.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesDeny {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#privileges DataDatabricksPolicyInfos#privileges}
  */
  readonly privileges: string[];
}

export function dataDatabricksPolicyInfosPoliciesDenyToTerraform(struct?: DataDatabricksPolicyInfosPoliciesDeny): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    privileges: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.privileges),
  }
}


export function dataDatabricksPolicyInfosPoliciesDenyToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesDeny): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    privileges: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.privileges),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesDenyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesDeny | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._privileges !== undefined) {
      hasAnyValues = true;
      internalValueResult.privileges = this._privileges;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesDeny | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._privileges = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._privileges = value.privileges;
    }
  }

  // privileges - computed: true, optional: false, required: true
  private _privileges?: string[]; 
  public get privileges() {
    return this.getListAttribute('privileges');
  }
  public set privileges(value: string[]) {
    this._privileges = value;
  }
  // Temporarily expose input value. Use with caution.
  public get privilegesInput() {
    return this._privileges;
  }
}
export interface DataDatabricksPolicyInfosPoliciesGovernedTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_key DataDatabricksPolicyInfos#tag_key}
  */
  readonly tagKey: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_value DataDatabricksPolicyInfos#tag_value}
  */
  readonly tagValue?: string;
}

export function dataDatabricksPolicyInfosPoliciesGovernedTagsToTerraform(struct?: DataDatabricksPolicyInfosPoliciesGovernedTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
    tag_value: cdktn.stringToTerraform(struct!.tagValue),
  }
}


export function dataDatabricksPolicyInfosPoliciesGovernedTagsToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesGovernedTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_key: {
      value: cdktn.stringToHclTerraform(struct!.tagKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tag_value: {
      value: cdktn.stringToHclTerraform(struct!.tagValue),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesGovernedTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfosPoliciesGovernedTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._tagKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagKey = this._tagKey;
    }
    if (this._tagValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagValue = this._tagValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesGovernedTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._tagKey = undefined;
      this._tagValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._tagKey = value.tagKey;
      this._tagValue = value.tagValue;
    }
  }

  // tag_key - computed: true, optional: false, required: true
  private _tagKey?: string; 
  public get tagKey() {
    return this.getStringAttribute('tag_key');
  }
  public set tagKey(value: string) {
    this._tagKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tagKeyInput() {
    return this._tagKey;
  }

  // tag_value - computed: true, optional: true, required: false
  private _tagValue?: string; 
  public get tagValue() {
    return this.getStringAttribute('tag_value');
  }
  public set tagValue(value: string) {
    this._tagValue = value;
  }
  public resetTagValue() {
    this._tagValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagValueInput() {
    return this._tagValue;
  }
}

export class DataDatabricksPolicyInfosPoliciesGovernedTagsList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfosPoliciesGovernedTags[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfosPoliciesGovernedTagsOutputReference {
    return new DataDatabricksPolicyInfosPoliciesGovernedTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfosPoliciesGrant {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#privileges DataDatabricksPolicyInfos#privileges}
  */
  readonly privileges: string[];
}

export function dataDatabricksPolicyInfosPoliciesGrantToTerraform(struct?: DataDatabricksPolicyInfosPoliciesGrant): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    privileges: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.privileges),
  }
}


export function dataDatabricksPolicyInfosPoliciesGrantToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesGrant): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    privileges: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.privileges),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesGrantOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesGrant | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._privileges !== undefined) {
      hasAnyValues = true;
      internalValueResult.privileges = this._privileges;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesGrant | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._privileges = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._privileges = value.privileges;
    }
  }

  // privileges - computed: true, optional: false, required: true
  private _privileges?: string[]; 
  public get privileges() {
    return this.getListAttribute('privileges');
  }
  public set privileges(value: string[]) {
    this._privileges = value;
  }
  // Temporarily expose input value. Use with caution.
  public get privilegesInput() {
    return this._privileges;
  }
}
export interface DataDatabricksPolicyInfosPoliciesMatchColumns {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#alias DataDatabricksPolicyInfos#alias}
  */
  readonly alias?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#condition DataDatabricksPolicyInfos#condition}
  */
  readonly condition?: string;
}

export function dataDatabricksPolicyInfosPoliciesMatchColumnsToTerraform(struct?: DataDatabricksPolicyInfosPoliciesMatchColumns): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    condition: cdktn.stringToTerraform(struct!.condition),
  }
}


export function dataDatabricksPolicyInfosPoliciesMatchColumnsToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesMatchColumns): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alias: {
      value: cdktn.stringToHclTerraform(struct!.alias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    condition: {
      value: cdktn.stringToHclTerraform(struct!.condition),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesMatchColumnsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfosPoliciesMatchColumns | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alias !== undefined) {
      hasAnyValues = true;
      internalValueResult.alias = this._alias;
    }
    if (this._condition !== undefined) {
      hasAnyValues = true;
      internalValueResult.condition = this._condition;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesMatchColumns | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._alias = undefined;
      this._condition = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._alias = value.alias;
      this._condition = value.condition;
    }
  }

  // alias - computed: true, optional: true, required: false
  private _alias?: string; 
  public get alias() {
    return this.getStringAttribute('alias');
  }
  public set alias(value: string) {
    this._alias = value;
  }
  public resetAlias() {
    this._alias = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aliasInput() {
    return this._alias;
  }

  // condition - computed: true, optional: true, required: false
  private _condition?: string; 
  public get condition() {
    return this.getStringAttribute('condition');
  }
  public set condition(value: string) {
    this._condition = value;
  }
  public resetCondition() {
    this._condition = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get conditionInput() {
    return this._condition;
  }
}

export class DataDatabricksPolicyInfosPoliciesMatchColumnsList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfosPoliciesMatchColumns[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfosPoliciesMatchColumnsOutputReference {
    return new DataDatabricksPolicyInfosPoliciesMatchColumnsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfosPoliciesProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#workspace_id DataDatabricksPolicyInfos#workspace_id}
  */
  readonly workspaceId?: string;
}

export function dataDatabricksPolicyInfosPoliciesProviderConfigToTerraform(struct?: DataDatabricksPolicyInfosPoliciesProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function dataDatabricksPolicyInfosPoliciesProviderConfigToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesProviderConfig | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfosPoliciesProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesProviderConfig | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#column_alias DataDatabricksPolicyInfos#column_alias}
  */
  readonly columnAlias: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_key DataDatabricksPolicyInfos#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_alias: cdktn.stringToTerraform(struct!.columnAlias),
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column_alias: {
      value: cdktn.stringToHclTerraform(struct!.columnAlias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tag_key: {
      value: cdktn.stringToHclTerraform(struct!.tagKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._columnAlias !== undefined) {
      hasAnyValues = true;
      internalValueResult.columnAlias = this._columnAlias;
    }
    if (this._tagKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagKey = this._tagKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._columnAlias = undefined;
      this._tagKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._columnAlias = value.columnAlias;
      this._tagKey = value.tagKey;
    }
  }

  // column_alias - computed: true, optional: false, required: true
  private _columnAlias?: string; 
  public get columnAlias() {
    return this.getStringAttribute('column_alias');
  }
  public set columnAlias(value: string) {
    this._columnAlias = value;
  }
  // Temporarily expose input value. Use with caution.
  public get columnAliasInput() {
    return this._columnAlias;
  }

  // tag_key - computed: true, optional: false, required: true
  private _tagKey?: string; 
  public get tagKey() {
    return this.getStringAttribute('tag_key');
  }
  public set tagKey(value: string) {
    this._tagKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tagKeyInput() {
    return this._tagKey;
  }
}
export interface DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_key DataDatabricksPolicyInfos#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_key: {
      value: cdktn.stringToHclTerraform(struct!.tagKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._tagKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagKey = this._tagKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._tagKey = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._tagKey = value.tagKey;
    }
  }

  // tag_key - computed: true, optional: false, required: true
  private _tagKey?: string; 
  public get tagKey() {
    return this.getStringAttribute('tag_key');
  }
  public set tagKey(value: string) {
    this._tagKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tagKeyInput() {
    return this._tagKey;
  }
}
export interface DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#column_tag_value DataDatabricksPolicyInfos#column_tag_value}
  */
  readonly columnTagValue?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_value DataDatabricksPolicyInfos#tag_value}
  */
  readonly tagValue?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue;
}

export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionToTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_tag_value: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct!.columnTagValue),
    tag_value: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct!.tagValue),
  }
}


export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column_tag_value: {
      value: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct!.columnTagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue",
    },
    tag_value: {
      value: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct!.tagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._columnTagValue?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.columnTagValue = this._columnTagValue?.internalValue;
    }
    if (this._tagValue?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagValue = this._tagValue?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._columnTagValue.internalValue = undefined;
      this._tagValue.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._columnTagValue.internalValue = value.columnTagValue;
      this._tagValue.internalValue = value.tagValue;
    }
  }

  // column_tag_value - computed: true, optional: true, required: false
  private _columnTagValue = new DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference(this, "column_tag_value");
  public get columnTagValue() {
    return this._columnTagValue;
  }
  public putColumnTagValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue) {
    this._columnTagValue.internalValue = value;
  }
  public resetColumnTagValue() {
    this._columnTagValue.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get columnTagValueInput() {
    return this._columnTagValue.internalValue;
  }

  // tag_value - computed: true, optional: true, required: false
  private _tagValue = new DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference(this, "tag_value");
  public get tagValue() {
    return this._tagValue;
  }
  public putTagValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue) {
    this._tagValue.internalValue = value;
  }
  public resetTagValue() {
    this._tagValue.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagValueInput() {
    return this._tagValue.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#tag_introspection DataDatabricksPolicyInfos#tag_introspection}
  */
  readonly tagIntrospection?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection;
}

export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionToTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_introspection: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionToTerraform(struct!.tagIntrospection),
  }
}


export function dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_introspection: {
      value: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct!.tagIntrospection),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._tagIntrospection?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tagIntrospection = this._tagIntrospection?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._tagIntrospection.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._tagIntrospection.internalValue = value.tagIntrospection;
    }
  }

  // tag_introspection - computed: true, optional: true, required: false
  private _tagIntrospection = new DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospectionOutputReference(this, "tag_introspection");
  public get tagIntrospection() {
    return this._tagIntrospection;
  }
  public putTagIntrospection(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionTagIntrospection) {
    this._tagIntrospection.internalValue = value;
  }
  public resetTagIntrospection() {
    this._tagIntrospection.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagIntrospectionInput() {
    return this._tagIntrospection.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesRowFilterUsing {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#alias DataDatabricksPolicyInfos#alias}
  */
  readonly alias?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#constant DataDatabricksPolicyInfos#constant}
  */
  readonly constant?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#function_arg_expression DataDatabricksPolicyInfos#function_arg_expression}
  */
  readonly functionArgExpression?: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression;
}

export function dataDatabricksPolicyInfosPoliciesRowFilterUsingToTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsing | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    constant: cdktn.stringToTerraform(struct!.constant),
    function_arg_expression: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionToTerraform(struct!.functionArgExpression),
  }
}


export function dataDatabricksPolicyInfosPoliciesRowFilterUsingToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilterUsing | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alias: {
      value: cdktn.stringToHclTerraform(struct!.alias),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    constant: {
      value: cdktn.stringToHclTerraform(struct!.constant),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    function_arg_expression: {
      value: dataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionToHclTerraform(struct!.functionArgExpression),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesRowFilterUsingOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfosPoliciesRowFilterUsing | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alias !== undefined) {
      hasAnyValues = true;
      internalValueResult.alias = this._alias;
    }
    if (this._constant !== undefined) {
      hasAnyValues = true;
      internalValueResult.constant = this._constant;
    }
    if (this._functionArgExpression?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.functionArgExpression = this._functionArgExpression?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesRowFilterUsing | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._alias = undefined;
      this._constant = undefined;
      this._functionArgExpression.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._alias = value.alias;
      this._constant = value.constant;
      this._functionArgExpression.internalValue = value.functionArgExpression;
    }
  }

  // alias - computed: true, optional: true, required: false
  private _alias?: string; 
  public get alias() {
    return this.getStringAttribute('alias');
  }
  public set alias(value: string) {
    this._alias = value;
  }
  public resetAlias() {
    this._alias = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aliasInput() {
    return this._alias;
  }

  // constant - computed: true, optional: true, required: false
  private _constant?: string; 
  public get constant() {
    return this.getStringAttribute('constant');
  }
  public set constant(value: string) {
    this._constant = value;
  }
  public resetConstant() {
    this._constant = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get constantInput() {
    return this._constant;
  }

  // function_arg_expression - computed: true, optional: true, required: false
  private _functionArgExpression = new DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpressionOutputReference(this, "function_arg_expression");
  public get functionArgExpression() {
    return this._functionArgExpression;
  }
  public putFunctionArgExpression(value: DataDatabricksPolicyInfosPoliciesRowFilterUsingFunctionArgExpression) {
    this._functionArgExpression.internalValue = value;
  }
  public resetFunctionArgExpression() {
    this._functionArgExpression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get functionArgExpressionInput() {
    return this._functionArgExpression.internalValue;
  }
}

export class DataDatabricksPolicyInfosPoliciesRowFilterUsingList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfosPoliciesRowFilterUsing[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfosPoliciesRowFilterUsingOutputReference {
    return new DataDatabricksPolicyInfosPoliciesRowFilterUsingOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfosPoliciesRowFilter {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#function_name DataDatabricksPolicyInfos#function_name}
  */
  readonly functionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#using DataDatabricksPolicyInfos#using}
  */
  readonly using?: DataDatabricksPolicyInfosPoliciesRowFilterUsing[] | cdktn.IResolvable;
}

export function dataDatabricksPolicyInfosPoliciesRowFilterToTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    function_name: cdktn.stringToTerraform(struct!.functionName),
    using: cdktn.listMapper(dataDatabricksPolicyInfosPoliciesRowFilterUsingToTerraform, false)(struct!.using),
  }
}


export function dataDatabricksPolicyInfosPoliciesRowFilterToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesRowFilter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    function_name: {
      value: cdktn.stringToHclTerraform(struct!.functionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    using: {
      value: cdktn.listMapperHcl(dataDatabricksPolicyInfosPoliciesRowFilterUsingToHclTerraform, false)(struct!.using),
      isBlock: true,
      type: "list",
      storageClassType: "DataDatabricksPolicyInfosPoliciesRowFilterUsingList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesRowFilterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesRowFilter | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._functionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.functionName = this._functionName;
    }
    if (this._using?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.using = this._using?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesRowFilter | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._functionName = undefined;
      this._using.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._functionName = value.functionName;
      this._using.internalValue = value.using;
    }
  }

  // function_name - computed: true, optional: false, required: true
  private _functionName?: string; 
  public get functionName() {
    return this.getStringAttribute('function_name');
  }
  public set functionName(value: string) {
    this._functionName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get functionNameInput() {
    return this._functionName;
  }

  // using - computed: true, optional: true, required: false
  private _using = new DataDatabricksPolicyInfosPoliciesRowFilterUsingList(this, "using", false);
  public get using() {
    return this._using;
  }
  public putUsing(value: DataDatabricksPolicyInfosPoliciesRowFilterUsing[] | cdktn.IResolvable) {
    this._using.internalValue = value;
  }
  public resetUsing() {
    this._using.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usingInput() {
    return this._using.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#guardrail DataDatabricksPolicyInfos#guardrail}
  */
  readonly guardrail: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#model_service_name DataDatabricksPolicyInfos#model_service_name}
  */
  readonly modelServiceName: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudgeToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    guardrail: cdktn.stringToTerraform(struct!.guardrail),
    model_service_name: cdktn.stringToTerraform(struct!.modelServiceName),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudgeToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    guardrail: {
      value: cdktn.stringToHclTerraform(struct!.guardrail),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    model_service_name: {
      value: cdktn.stringToHclTerraform(struct!.modelServiceName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudgeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._guardrail !== undefined) {
      hasAnyValues = true;
      internalValueResult.guardrail = this._guardrail;
    }
    if (this._modelServiceName !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelServiceName = this._modelServiceName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._guardrail = undefined;
      this._modelServiceName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._guardrail = value.guardrail;
      this._modelServiceName = value.modelServiceName;
    }
  }

  // guardrail - computed: true, optional: false, required: true
  private _guardrail?: string; 
  public get guardrail() {
    return this.getStringAttribute('guardrail');
  }
  public set guardrail(value: string) {
    this._guardrail = value;
  }
  // Temporarily expose input value. Use with caution.
  public get guardrailInput() {
    return this._guardrail;
  }

  // is_deleted - computed: true, optional: false, required: false
  public get isDeleted() {
    return this.getBooleanAttribute('is_deleted');
  }

  // model_service_name - computed: true, optional: false, required: true
  private _modelServiceName?: string; 
  public get modelServiceName() {
    return this.getStringAttribute('model_service_name');
  }
  public set modelServiceName(value: string) {
    this._modelServiceName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modelServiceNameInput() {
    return this._modelServiceName;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#classifier_name DataDatabricksPolicyInfos#classifier_name}
  */
  readonly classifierName: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    classifier_name: cdktn.stringToTerraform(struct!.classifierName),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    classifier_name: {
      value: cdktn.stringToHclTerraform(struct!.classifierName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._classifierName !== undefined) {
      hasAnyValues = true;
      internalValueResult.classifierName = this._classifierName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._classifierName = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._classifierName = value.classifierName;
    }
  }

  // classifier_name - computed: true, optional: false, required: true
  private _classifierName?: string; 
  public get classifierName() {
    return this.getStringAttribute('classifier_name');
  }
  public set classifierName(value: string) {
    this._classifierName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get classifierNameInput() {
    return this._classifierName;
  }
}

export class DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersOutputReference {
    return new DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#action DataDatabricksPolicyInfos#action}
  */
  readonly action: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#classifiers DataDatabricksPolicyInfos#classifiers}
  */
  readonly classifiers: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers[] | cdktn.IResolvable;
}

export function dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    action: cdktn.stringToTerraform(struct!.action),
    classifiers: cdktn.listMapper(dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersToTerraform, false)(struct!.classifiers),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    action: {
      value: cdktn.stringToHclTerraform(struct!.action),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    classifiers: {
      value: cdktn.listMapperHcl(dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersToHclTerraform, false)(struct!.classifiers),
      isBlock: true,
      type: "list",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._action !== undefined) {
      hasAnyValues = true;
      internalValueResult.action = this._action;
    }
    if (this._classifiers?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.classifiers = this._classifiers?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._action = undefined;
      this._classifiers.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._action = value.action;
      this._classifiers.internalValue = value.classifiers;
    }
  }

  // action - computed: true, optional: false, required: true
  private _action?: string; 
  public get action() {
    return this.getStringAttribute('action');
  }
  public set action(value: string) {
    this._action = value;
  }
  // Temporarily expose input value. Use with caution.
  public get actionInput() {
    return this._action;
  }

  // classifiers - computed: true, optional: false, required: true
  private _classifiers = new DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiersList(this, "classifiers", false);
  public get classifiers() {
    return this._classifiers;
  }
  public putClassifiers(value: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataClassifiers[] | cdktn.IResolvable) {
    this._classifiers.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get classifiersInput() {
    return this._classifiers.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceBuiltin {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#llm_judge DataDatabricksPolicyInfos#llm_judge}
  */
  readonly llmJudge?: DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#sensitive_data DataDatabricksPolicyInfos#sensitive_data}
  */
  readonly sensitiveData?: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData;
}

export function dataDatabricksPolicyInfosPoliciesServiceBuiltinToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltin | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    llm_judge: dataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudgeToTerraform(struct!.llmJudge),
    sensitive_data: dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataToTerraform(struct!.sensitiveData),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceBuiltinToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceBuiltin | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    llm_judge: {
      value: dataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudgeToHclTerraform(struct!.llmJudge),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge",
    },
    sensitive_data: {
      value: dataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataToHclTerraform(struct!.sensitiveData),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceBuiltinOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceBuiltin | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._llmJudge?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.llmJudge = this._llmJudge?.internalValue;
    }
    if (this._sensitiveData?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sensitiveData = this._sensitiveData?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceBuiltin | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._llmJudge.internalValue = undefined;
      this._sensitiveData.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._llmJudge.internalValue = value.llmJudge;
      this._sensitiveData.internalValue = value.sensitiveData;
    }
  }

  // llm_judge - computed: true, optional: true, required: false
  private _llmJudge = new DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudgeOutputReference(this, "llm_judge");
  public get llmJudge() {
    return this._llmJudge;
  }
  public putLlmJudge(value: DataDatabricksPolicyInfosPoliciesServiceBuiltinLlmJudge) {
    this._llmJudge.internalValue = value;
  }
  public resetLlmJudge() {
    this._llmJudge.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get llmJudgeInput() {
    return this._llmJudge.internalValue;
  }

  // sensitive_data - computed: true, optional: true, required: false
  private _sensitiveData = new DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveDataOutputReference(this, "sensitive_data");
  public get sensitiveData() {
    return this._sensitiveData;
  }
  public putSensitiveData(value: DataDatabricksPolicyInfosPoliciesServiceBuiltinSensitiveData) {
    this._sensitiveData.internalValue = value;
  }
  public resetSensitiveData() {
    this._sensitiveData.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sensitiveDataInput() {
    return this._sensitiveData.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceConversationWindow {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#max_turns DataDatabricksPolicyInfos#max_turns}
  */
  readonly maxTurns?: number;
}

export function dataDatabricksPolicyInfosPoliciesServiceConversationWindowToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceConversationWindow | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_turns: cdktn.numberToTerraform(struct!.maxTurns),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceConversationWindowToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceConversationWindow | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_turns: {
      value: cdktn.numberToHclTerraform(struct!.maxTurns),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceConversationWindowOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceConversationWindow | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxTurns !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxTurns = this._maxTurns;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceConversationWindow | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxTurns = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxTurns = value.maxTurns;
    }
  }

  // max_turns - computed: true, optional: true, required: false
  private _maxTurns?: number; 
  public get maxTurns() {
    return this.getNumberAttribute('max_turns');
  }
  public set maxTurns(value: number) {
    this._maxTurns = value;
  }
  public resetMaxTurns() {
    this._maxTurns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxTurnsInput() {
    return this._maxTurns;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#action DataDatabricksPolicyInfos#action}
  */
  readonly action: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#model_service_name DataDatabricksPolicyInfos#model_service_name}
  */
  readonly modelServiceName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#prompt DataDatabricksPolicyInfos#prompt}
  */
  readonly prompt: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceCustomLlmJudgeToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    action: cdktn.stringToTerraform(struct!.action),
    model_service_name: cdktn.stringToTerraform(struct!.modelServiceName),
    prompt: cdktn.stringToTerraform(struct!.prompt),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceCustomLlmJudgeToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    action: {
      value: cdktn.stringToHclTerraform(struct!.action),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    model_service_name: {
      value: cdktn.stringToHclTerraform(struct!.modelServiceName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    prompt: {
      value: cdktn.stringToHclTerraform(struct!.prompt),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudgeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._action !== undefined) {
      hasAnyValues = true;
      internalValueResult.action = this._action;
    }
    if (this._modelServiceName !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelServiceName = this._modelServiceName;
    }
    if (this._prompt !== undefined) {
      hasAnyValues = true;
      internalValueResult.prompt = this._prompt;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._action = undefined;
      this._modelServiceName = undefined;
      this._prompt = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._action = value.action;
      this._modelServiceName = value.modelServiceName;
      this._prompt = value.prompt;
    }
  }

  // action - computed: true, optional: false, required: true
  private _action?: string; 
  public get action() {
    return this.getStringAttribute('action');
  }
  public set action(value: string) {
    this._action = value;
  }
  // Temporarily expose input value. Use with caution.
  public get actionInput() {
    return this._action;
  }

  // is_deleted - computed: true, optional: false, required: false
  public get isDeleted() {
    return this.getBooleanAttribute('is_deleted');
  }

  // model_service_name - computed: true, optional: false, required: true
  private _modelServiceName?: string; 
  public get modelServiceName() {
    return this.getStringAttribute('model_service_name');
  }
  public set modelServiceName(value: string) {
    this._modelServiceName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modelServiceNameInput() {
    return this._modelServiceName;
  }

  // prompt - computed: true, optional: false, required: true
  private _prompt?: string; 
  public get prompt() {
    return this.getStringAttribute('prompt');
  }
  public set prompt(value: string) {
    this._prompt = value;
  }
  // Temporarily expose input value. Use with caution.
  public get promptInput() {
    return this._prompt;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#config DataDatabricksPolicyInfos#config}
  */
  readonly config?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#function_name DataDatabricksPolicyInfos#function_name}
  */
  readonly functionName: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceCustomPythonFunctionToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    config: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.config),
    function_name: cdktn.stringToTerraform(struct!.functionName),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceCustomPythonFunctionToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    config: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.config),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    function_name: {
      value: cdktn.stringToHclTerraform(struct!.functionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunctionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._config !== undefined) {
      hasAnyValues = true;
      internalValueResult.config = this._config;
    }
    if (this._functionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.functionName = this._functionName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._config = undefined;
      this._functionName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._config = value.config;
      this._functionName = value.functionName;
    }
  }

  // config - computed: true, optional: true, required: false
  private _config?: { [key: string]: string }; 
  public get config() {
    return this.getStringMapAttribute('config');
  }
  public set config(value: { [key: string]: string }) {
    this._config = value;
  }
  public resetConfig() {
    this._config = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get configInput() {
    return this._config;
  }

  // function_name - computed: true, optional: false, required: true
  private _functionName?: string; 
  public get functionName() {
    return this.getStringAttribute('function_name');
  }
  public set functionName(value: string) {
    this._functionName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get functionNameInput() {
    return this._functionName;
  }

  // is_deleted - computed: true, optional: false, required: false
  public get isDeleted() {
    return this.getBooleanAttribute('is_deleted');
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#function_name DataDatabricksPolicyInfos#function_name}
  */
  readonly functionName: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceCustomSqlFunctionToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    function_name: cdktn.stringToTerraform(struct!.functionName),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceCustomSqlFunctionToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    function_name: {
      value: cdktn.stringToHclTerraform(struct!.functionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunctionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._functionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.functionName = this._functionName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._functionName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._functionName = value.functionName;
    }
  }

  // function_name - computed: true, optional: false, required: true
  private _functionName?: string; 
  public get functionName() {
    return this.getStringAttribute('function_name');
  }
  public set functionName(value: string) {
    this._functionName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get functionNameInput() {
    return this._functionName;
  }

  // is_deleted - computed: true, optional: false, required: false
  public get isDeleted() {
    return this.getBooleanAttribute('is_deleted');
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceCustom {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#llm_judge DataDatabricksPolicyInfos#llm_judge}
  */
  readonly llmJudge?: DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#python_function DataDatabricksPolicyInfos#python_function}
  */
  readonly pythonFunction?: DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#sql_function DataDatabricksPolicyInfos#sql_function}
  */
  readonly sqlFunction?: DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction;
}

export function dataDatabricksPolicyInfosPoliciesServiceCustomToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    llm_judge: dataDatabricksPolicyInfosPoliciesServiceCustomLlmJudgeToTerraform(struct!.llmJudge),
    python_function: dataDatabricksPolicyInfosPoliciesServiceCustomPythonFunctionToTerraform(struct!.pythonFunction),
    sql_function: dataDatabricksPolicyInfosPoliciesServiceCustomSqlFunctionToTerraform(struct!.sqlFunction),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceCustomToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    llm_judge: {
      value: dataDatabricksPolicyInfosPoliciesServiceCustomLlmJudgeToHclTerraform(struct!.llmJudge),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge",
    },
    python_function: {
      value: dataDatabricksPolicyInfosPoliciesServiceCustomPythonFunctionToHclTerraform(struct!.pythonFunction),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction",
    },
    sql_function: {
      value: dataDatabricksPolicyInfosPoliciesServiceCustomSqlFunctionToHclTerraform(struct!.sqlFunction),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceCustomOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceCustom | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._llmJudge?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.llmJudge = this._llmJudge?.internalValue;
    }
    if (this._pythonFunction?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.pythonFunction = this._pythonFunction?.internalValue;
    }
    if (this._sqlFunction?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sqlFunction = this._sqlFunction?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceCustom | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._llmJudge.internalValue = undefined;
      this._pythonFunction.internalValue = undefined;
      this._sqlFunction.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._llmJudge.internalValue = value.llmJudge;
      this._pythonFunction.internalValue = value.pythonFunction;
      this._sqlFunction.internalValue = value.sqlFunction;
    }
  }

  // llm_judge - computed: true, optional: true, required: false
  private _llmJudge = new DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudgeOutputReference(this, "llm_judge");
  public get llmJudge() {
    return this._llmJudge;
  }
  public putLlmJudge(value: DataDatabricksPolicyInfosPoliciesServiceCustomLlmJudge) {
    this._llmJudge.internalValue = value;
  }
  public resetLlmJudge() {
    this._llmJudge.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get llmJudgeInput() {
    return this._llmJudge.internalValue;
  }

  // python_function - computed: true, optional: true, required: false
  private _pythonFunction = new DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunctionOutputReference(this, "python_function");
  public get pythonFunction() {
    return this._pythonFunction;
  }
  public putPythonFunction(value: DataDatabricksPolicyInfosPoliciesServiceCustomPythonFunction) {
    this._pythonFunction.internalValue = value;
  }
  public resetPythonFunction() {
    this._pythonFunction.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pythonFunctionInput() {
    return this._pythonFunction.internalValue;
  }

  // sql_function - computed: true, optional: true, required: false
  private _sqlFunction = new DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunctionOutputReference(this, "sql_function");
  public get sqlFunction() {
    return this._sqlFunction;
  }
  public putSqlFunction(value: DataDatabricksPolicyInfosPoliciesServiceCustomSqlFunction) {
    this._sqlFunction.internalValue = value;
  }
  public resetSqlFunction() {
    this._sqlFunction.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sqlFunctionInput() {
    return this._sqlFunction.internalValue;
  }
}
export interface DataDatabricksPolicyInfosPoliciesServiceExternal {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#connection_name DataDatabricksPolicyInfos#connection_name}
  */
  readonly connectionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#path DataDatabricksPolicyInfos#path}
  */
  readonly path?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#policy_config DataDatabricksPolicyInfos#policy_config}
  */
  readonly policyConfig?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#timeout DataDatabricksPolicyInfos#timeout}
  */
  readonly timeout?: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceExternalToTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceExternal | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    connection_name: cdktn.stringToTerraform(struct!.connectionName),
    path: cdktn.stringToTerraform(struct!.path),
    policy_config: cdktn.stringToTerraform(struct!.policyConfig),
    timeout: cdktn.stringToTerraform(struct!.timeout),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceExternalToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesServiceExternal | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    connection_name: {
      value: cdktn.stringToHclTerraform(struct!.connectionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    path: {
      value: cdktn.stringToHclTerraform(struct!.path),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    policy_config: {
      value: cdktn.stringToHclTerraform(struct!.policyConfig),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    timeout: {
      value: cdktn.stringToHclTerraform(struct!.timeout),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceExternalOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesServiceExternal | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._connectionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.connectionName = this._connectionName;
    }
    if (this._path !== undefined) {
      hasAnyValues = true;
      internalValueResult.path = this._path;
    }
    if (this._policyConfig !== undefined) {
      hasAnyValues = true;
      internalValueResult.policyConfig = this._policyConfig;
    }
    if (this._timeout !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeout = this._timeout;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesServiceExternal | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._connectionName = undefined;
      this._path = undefined;
      this._policyConfig = undefined;
      this._timeout = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._connectionName = value.connectionName;
      this._path = value.path;
      this._policyConfig = value.policyConfig;
      this._timeout = value.timeout;
    }
  }

  // connection_name - computed: true, optional: false, required: true
  private _connectionName?: string; 
  public get connectionName() {
    return this.getStringAttribute('connection_name');
  }
  public set connectionName(value: string) {
    this._connectionName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get connectionNameInput() {
    return this._connectionName;
  }

  // is_deleted - computed: true, optional: false, required: false
  public get isDeleted() {
    return this.getBooleanAttribute('is_deleted');
  }

  // path - computed: true, optional: true, required: false
  private _path?: string; 
  public get path() {
    return this.getStringAttribute('path');
  }
  public set path(value: string) {
    this._path = value;
  }
  public resetPath() {
    this._path = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pathInput() {
    return this._path;
  }

  // policy_config - computed: true, optional: true, required: false
  private _policyConfig?: string; 
  public get policyConfig() {
    return this.getStringAttribute('policy_config');
  }
  public set policyConfig(value: string) {
    this._policyConfig = value;
  }
  public resetPolicyConfig() {
    this._policyConfig = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get policyConfigInput() {
    return this._policyConfig;
  }

  // timeout - computed: true, optional: true, required: false
  private _timeout?: string; 
  public get timeout() {
    return this.getStringAttribute('timeout');
  }
  public set timeout(value: string) {
    this._timeout = value;
  }
  public resetTimeout() {
    this._timeout = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutInput() {
    return this._timeout;
  }
}
export interface DataDatabricksPolicyInfosPoliciesService {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#builtin DataDatabricksPolicyInfos#builtin}
  */
  readonly builtin?: DataDatabricksPolicyInfosPoliciesServiceBuiltin;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#conversation_window DataDatabricksPolicyInfos#conversation_window}
  */
  readonly conversationWindow?: DataDatabricksPolicyInfosPoliciesServiceConversationWindow;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#custom DataDatabricksPolicyInfos#custom}
  */
  readonly custom?: DataDatabricksPolicyInfosPoliciesServiceCustom;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#external DataDatabricksPolicyInfos#external}
  */
  readonly external?: DataDatabricksPolicyInfosPoliciesServiceExternal;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#mode DataDatabricksPolicyInfos#mode}
  */
  readonly mode: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#phases DataDatabricksPolicyInfos#phases}
  */
  readonly phases?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#rank DataDatabricksPolicyInfos#rank}
  */
  readonly rank?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#stream_mode DataDatabricksPolicyInfos#stream_mode}
  */
  readonly streamMode?: string;
}

export function dataDatabricksPolicyInfosPoliciesServiceToTerraform(struct?: DataDatabricksPolicyInfosPoliciesService): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    builtin: dataDatabricksPolicyInfosPoliciesServiceBuiltinToTerraform(struct!.builtin),
    conversation_window: dataDatabricksPolicyInfosPoliciesServiceConversationWindowToTerraform(struct!.conversationWindow),
    custom: dataDatabricksPolicyInfosPoliciesServiceCustomToTerraform(struct!.custom),
    external: dataDatabricksPolicyInfosPoliciesServiceExternalToTerraform(struct!.external),
    mode: cdktn.stringToTerraform(struct!.mode),
    phases: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.phases),
    rank: cdktn.numberToTerraform(struct!.rank),
    stream_mode: cdktn.stringToTerraform(struct!.streamMode),
  }
}


export function dataDatabricksPolicyInfosPoliciesServiceToHclTerraform(struct?: DataDatabricksPolicyInfosPoliciesService): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    builtin: {
      value: dataDatabricksPolicyInfosPoliciesServiceBuiltinToHclTerraform(struct!.builtin),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceBuiltin",
    },
    conversation_window: {
      value: dataDatabricksPolicyInfosPoliciesServiceConversationWindowToHclTerraform(struct!.conversationWindow),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceConversationWindow",
    },
    custom: {
      value: dataDatabricksPolicyInfosPoliciesServiceCustomToHclTerraform(struct!.custom),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceCustom",
    },
    external: {
      value: dataDatabricksPolicyInfosPoliciesServiceExternalToHclTerraform(struct!.external),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesServiceExternal",
    },
    mode: {
      value: cdktn.stringToHclTerraform(struct!.mode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    phases: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.phases),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    rank: {
      value: cdktn.numberToHclTerraform(struct!.rank),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    stream_mode: {
      value: cdktn.stringToHclTerraform(struct!.streamMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesServiceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosPoliciesService | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._builtin?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.builtin = this._builtin?.internalValue;
    }
    if (this._conversationWindow?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.conversationWindow = this._conversationWindow?.internalValue;
    }
    if (this._custom?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.custom = this._custom?.internalValue;
    }
    if (this._external?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.external = this._external?.internalValue;
    }
    if (this._mode !== undefined) {
      hasAnyValues = true;
      internalValueResult.mode = this._mode;
    }
    if (this._phases !== undefined) {
      hasAnyValues = true;
      internalValueResult.phases = this._phases;
    }
    if (this._rank !== undefined) {
      hasAnyValues = true;
      internalValueResult.rank = this._rank;
    }
    if (this._streamMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.streamMode = this._streamMode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPoliciesService | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._builtin.internalValue = undefined;
      this._conversationWindow.internalValue = undefined;
      this._custom.internalValue = undefined;
      this._external.internalValue = undefined;
      this._mode = undefined;
      this._phases = undefined;
      this._rank = undefined;
      this._streamMode = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._builtin.internalValue = value.builtin;
      this._conversationWindow.internalValue = value.conversationWindow;
      this._custom.internalValue = value.custom;
      this._external.internalValue = value.external;
      this._mode = value.mode;
      this._phases = value.phases;
      this._rank = value.rank;
      this._streamMode = value.streamMode;
    }
  }

  // builtin - computed: true, optional: true, required: false
  private _builtin = new DataDatabricksPolicyInfosPoliciesServiceBuiltinOutputReference(this, "builtin");
  public get builtin() {
    return this._builtin;
  }
  public putBuiltin(value: DataDatabricksPolicyInfosPoliciesServiceBuiltin) {
    this._builtin.internalValue = value;
  }
  public resetBuiltin() {
    this._builtin.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get builtinInput() {
    return this._builtin.internalValue;
  }

  // conversation_window - computed: true, optional: true, required: false
  private _conversationWindow = new DataDatabricksPolicyInfosPoliciesServiceConversationWindowOutputReference(this, "conversation_window");
  public get conversationWindow() {
    return this._conversationWindow;
  }
  public putConversationWindow(value: DataDatabricksPolicyInfosPoliciesServiceConversationWindow) {
    this._conversationWindow.internalValue = value;
  }
  public resetConversationWindow() {
    this._conversationWindow.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get conversationWindowInput() {
    return this._conversationWindow.internalValue;
  }

  // custom - computed: true, optional: true, required: false
  private _custom = new DataDatabricksPolicyInfosPoliciesServiceCustomOutputReference(this, "custom");
  public get custom() {
    return this._custom;
  }
  public putCustom(value: DataDatabricksPolicyInfosPoliciesServiceCustom) {
    this._custom.internalValue = value;
  }
  public resetCustom() {
    this._custom.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customInput() {
    return this._custom.internalValue;
  }

  // external - computed: true, optional: true, required: false
  private _external = new DataDatabricksPolicyInfosPoliciesServiceExternalOutputReference(this, "external");
  public get external() {
    return this._external;
  }
  public putExternal(value: DataDatabricksPolicyInfosPoliciesServiceExternal) {
    this._external.internalValue = value;
  }
  public resetExternal() {
    this._external.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get externalInput() {
    return this._external.internalValue;
  }

  // mode - computed: true, optional: false, required: true
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
  }

  // phases - computed: true, optional: true, required: false
  private _phases?: string[]; 
  public get phases() {
    return this.getListAttribute('phases');
  }
  public set phases(value: string[]) {
    this._phases = value;
  }
  public resetPhases() {
    this._phases = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get phasesInput() {
    return this._phases;
  }

  // rank - computed: true, optional: true, required: false
  private _rank?: number; 
  public get rank() {
    return this.getNumberAttribute('rank');
  }
  public set rank(value: number) {
    this._rank = value;
  }
  public resetRank() {
    this._rank = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rankInput() {
    return this._rank;
  }

  // stream_mode - computed: true, optional: true, required: false
  private _streamMode?: string; 
  public get streamMode() {
    return this.getStringAttribute('stream_mode');
  }
  public set streamMode(value: string) {
    this._streamMode = value;
  }
  public resetStreamMode() {
    this._streamMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get streamModeInput() {
    return this._streamMode;
  }
}
export interface DataDatabricksPolicyInfosPolicies {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#name DataDatabricksPolicyInfos#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#on_securable_fullname DataDatabricksPolicyInfos#on_securable_fullname}
  */
  readonly onSecurableFullname: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#on_securable_type DataDatabricksPolicyInfos#on_securable_type}
  */
  readonly onSecurableType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#provider_config DataDatabricksPolicyInfos#provider_config}
  */
  readonly providerConfig?: DataDatabricksPolicyInfosPoliciesProviderConfig;
}

export function dataDatabricksPolicyInfosPoliciesToTerraform(struct?: DataDatabricksPolicyInfosPolicies): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    on_securable_fullname: cdktn.stringToTerraform(struct!.onSecurableFullname),
    on_securable_type: cdktn.stringToTerraform(struct!.onSecurableType),
    provider_config: dataDatabricksPolicyInfosPoliciesProviderConfigToTerraform(struct!.providerConfig),
  }
}


export function dataDatabricksPolicyInfosPoliciesToHclTerraform(struct?: DataDatabricksPolicyInfosPolicies): any {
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
    on_securable_fullname: {
      value: cdktn.stringToHclTerraform(struct!.onSecurableFullname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    on_securable_type: {
      value: cdktn.stringToHclTerraform(struct!.onSecurableType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    provider_config: {
      value: dataDatabricksPolicyInfosPoliciesProviderConfigToHclTerraform(struct!.providerConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfosPoliciesProviderConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfosPoliciesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfosPolicies | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._onSecurableFullname !== undefined) {
      hasAnyValues = true;
      internalValueResult.onSecurableFullname = this._onSecurableFullname;
    }
    if (this._onSecurableType !== undefined) {
      hasAnyValues = true;
      internalValueResult.onSecurableType = this._onSecurableType;
    }
    if (this._providerConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.providerConfig = this._providerConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfosPolicies | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._name = undefined;
      this._onSecurableFullname = undefined;
      this._onSecurableType = undefined;
      this._providerConfig.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._name = value.name;
      this._onSecurableFullname = value.onSecurableFullname;
      this._onSecurableType = value.onSecurableType;
      this._providerConfig.internalValue = value.providerConfig;
    }
  }

  // column_mask - computed: true, optional: false, required: false
  private _columnMask = new DataDatabricksPolicyInfosPoliciesColumnMaskOutputReference(this, "column_mask");
  public get columnMask() {
    return this._columnMask;
  }

  // comment - computed: true, optional: false, required: false
  public get comment() {
    return this.getStringAttribute('comment');
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getNumberAttribute('created_at');
  }

  // created_by - computed: true, optional: false, required: false
  public get createdBy() {
    return this.getStringAttribute('created_by');
  }

  // deny - computed: true, optional: false, required: false
  private _deny = new DataDatabricksPolicyInfosPoliciesDenyOutputReference(this, "deny");
  public get deny() {
    return this._deny;
  }

  // except_principals - computed: true, optional: false, required: false
  public get exceptPrincipals() {
    return this.getListAttribute('except_principals');
  }

  // for_securable_type - computed: true, optional: false, required: false
  public get forSecurableType() {
    return this.getStringAttribute('for_securable_type');
  }

  // governed_tags - computed: true, optional: false, required: false
  private _governedTags = new DataDatabricksPolicyInfosPoliciesGovernedTagsList(this, "governed_tags", false);
  public get governedTags() {
    return this._governedTags;
  }

  // grant - computed: true, optional: false, required: false
  private _grant = new DataDatabricksPolicyInfosPoliciesGrantOutputReference(this, "grant");
  public get grant() {
    return this._grant;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // match_columns - computed: true, optional: false, required: false
  private _matchColumns = new DataDatabricksPolicyInfosPoliciesMatchColumnsList(this, "match_columns", false);
  public get matchColumns() {
    return this._matchColumns;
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

  // on_securable_fullname - computed: true, optional: false, required: true
  private _onSecurableFullname?: string; 
  public get onSecurableFullname() {
    return this.getStringAttribute('on_securable_fullname');
  }
  public set onSecurableFullname(value: string) {
    this._onSecurableFullname = value;
  }
  // Temporarily expose input value. Use with caution.
  public get onSecurableFullnameInput() {
    return this._onSecurableFullname;
  }

  // on_securable_type - computed: true, optional: false, required: true
  private _onSecurableType?: string; 
  public get onSecurableType() {
    return this.getStringAttribute('on_securable_type');
  }
  public set onSecurableType(value: string) {
    this._onSecurableType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get onSecurableTypeInput() {
    return this._onSecurableType;
  }

  // policy_type - computed: true, optional: false, required: false
  public get policyType() {
    return this.getStringAttribute('policy_type');
  }

  // provider_config - computed: true, optional: true, required: false
  private _providerConfig = new DataDatabricksPolicyInfosPoliciesProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: DataDatabricksPolicyInfosPoliciesProviderConfig) {
    this._providerConfig.internalValue = value;
  }
  public resetProviderConfig() {
    this._providerConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigInput() {
    return this._providerConfig.internalValue;
  }

  // row_filter - computed: true, optional: false, required: false
  private _rowFilter = new DataDatabricksPolicyInfosPoliciesRowFilterOutputReference(this, "row_filter");
  public get rowFilter() {
    return this._rowFilter;
  }

  // service - computed: true, optional: false, required: false
  private _service = new DataDatabricksPolicyInfosPoliciesServiceOutputReference(this, "service");
  public get service() {
    return this._service;
  }

  // to_principals - computed: true, optional: false, required: false
  public get toPrincipals() {
    return this.getListAttribute('to_principals');
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getNumberAttribute('updated_at');
  }

  // updated_by - computed: true, optional: false, required: false
  public get updatedBy() {
    return this.getStringAttribute('updated_by');
  }

  // when_condition - computed: true, optional: false, required: false
  public get whenCondition() {
    return this.getStringAttribute('when_condition');
  }
}

export class DataDatabricksPolicyInfosPoliciesList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfosPolicies[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfosPoliciesOutputReference {
    return new DataDatabricksPolicyInfosPoliciesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfosProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#workspace_id DataDatabricksPolicyInfos#workspace_id}
  */
  readonly workspaceId?: string;
}

export function dataDatabricksPolicyInfosProviderConfigToTerraform(struct?: DataDatabricksPolicyInfosProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function dataDatabricksPolicyInfosProviderConfigToHclTerraform(struct?: DataDatabricksPolicyInfosProviderConfig | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfosProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfosProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfosProviderConfig | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos databricks_policy_infos}
*/
export class DataDatabricksPolicyInfos extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_policy_infos";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataDatabricksPolicyInfos resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataDatabricksPolicyInfos to import
  * @param importFromId The id of the existing DataDatabricksPolicyInfos that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataDatabricksPolicyInfos to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_policy_infos", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_infos databricks_policy_infos} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataDatabricksPolicyInfosConfig
  */
  public constructor(scope: Construct, id: string, config: DataDatabricksPolicyInfosConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_policy_infos',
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
    this._includeInherited = config.includeInherited;
    this._maxResults = config.maxResults;
    this._onSecurableFullname = config.onSecurableFullname;
    this._onSecurableType = config.onSecurableType;
    this._providerConfig.internalValue = config.providerConfig;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // include_inherited - computed: false, optional: true, required: false
  private _includeInherited?: boolean | cdktn.IResolvable; 
  public get includeInherited() {
    return this.getBooleanAttribute('include_inherited');
  }
  public set includeInherited(value: boolean | cdktn.IResolvable) {
    this._includeInherited = value;
  }
  public resetIncludeInherited() {
    this._includeInherited = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeInheritedInput() {
    return this._includeInherited;
  }

  // max_results - computed: false, optional: true, required: false
  private _maxResults?: number; 
  public get maxResults() {
    return this.getNumberAttribute('max_results');
  }
  public set maxResults(value: number) {
    this._maxResults = value;
  }
  public resetMaxResults() {
    this._maxResults = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxResultsInput() {
    return this._maxResults;
  }

  // on_securable_fullname - computed: false, optional: false, required: true
  private _onSecurableFullname?: string; 
  public get onSecurableFullname() {
    return this.getStringAttribute('on_securable_fullname');
  }
  public set onSecurableFullname(value: string) {
    this._onSecurableFullname = value;
  }
  // Temporarily expose input value. Use with caution.
  public get onSecurableFullnameInput() {
    return this._onSecurableFullname;
  }

  // on_securable_type - computed: false, optional: false, required: true
  private _onSecurableType?: string; 
  public get onSecurableType() {
    return this.getStringAttribute('on_securable_type');
  }
  public set onSecurableType(value: string) {
    this._onSecurableType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get onSecurableTypeInput() {
    return this._onSecurableType;
  }

  // policies - computed: true, optional: false, required: false
  private _policies = new DataDatabricksPolicyInfosPoliciesList(this, "policies", false);
  public get policies() {
    return this._policies;
  }

  // provider_config - computed: false, optional: true, required: false
  private _providerConfig = new DataDatabricksPolicyInfosProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: DataDatabricksPolicyInfosProviderConfig) {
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
      include_inherited: cdktn.booleanToTerraform(this._includeInherited),
      max_results: cdktn.numberToTerraform(this._maxResults),
      on_securable_fullname: cdktn.stringToTerraform(this._onSecurableFullname),
      on_securable_type: cdktn.stringToTerraform(this._onSecurableType),
      provider_config: dataDatabricksPolicyInfosProviderConfigToTerraform(this._providerConfig.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      include_inherited: {
        value: cdktn.booleanToHclTerraform(this._includeInherited),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      max_results: {
        value: cdktn.numberToHclTerraform(this._maxResults),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      on_securable_fullname: {
        value: cdktn.stringToHclTerraform(this._onSecurableFullname),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      on_securable_type: {
        value: cdktn.stringToHclTerraform(this._onSecurableType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_config: {
        value: dataDatabricksPolicyInfosProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "DataDatabricksPolicyInfosProviderConfig",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

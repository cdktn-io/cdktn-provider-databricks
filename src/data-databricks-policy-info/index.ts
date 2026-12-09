/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataDatabricksPolicyInfoConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#name DataDatabricksPolicyInfo#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#on_securable_fullname DataDatabricksPolicyInfo#on_securable_fullname}
  */
  readonly onSecurableFullname: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#on_securable_type DataDatabricksPolicyInfo#on_securable_type}
  */
  readonly onSecurableType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#provider_config DataDatabricksPolicyInfo#provider_config}
  */
  readonly providerConfig?: DataDatabricksPolicyInfoProviderConfig;
}
export interface DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#column_alias DataDatabricksPolicyInfo#column_alias}
  */
  readonly columnAlias: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_key DataDatabricksPolicyInfo#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_alias: cdktn.stringToTerraform(struct!.columnAlias),
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_key DataDatabricksPolicyInfo#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#column_tag_value DataDatabricksPolicyInfo#column_tag_value}
  */
  readonly columnTagValue?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_value DataDatabricksPolicyInfo#tag_value}
  */
  readonly tagValue?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue;
}

export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionToTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_tag_value: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct!.columnTagValue),
    tag_value: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct!.tagValue),
  }
}


export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column_tag_value: {
      value: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct!.columnTagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue",
    },
    tag_value: {
      value: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct!.tagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined) {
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
  private _columnTagValue = new DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference(this, "column_tag_value");
  public get columnTagValue() {
    return this._columnTagValue;
  }
  public putColumnTagValue(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionColumnTagValue) {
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
  private _tagValue = new DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference(this, "tag_value");
  public get tagValue() {
    return this._tagValue;
  }
  public putTagValue(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionTagValue) {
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
export interface DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_introspection DataDatabricksPolicyInfo#tag_introspection}
  */
  readonly tagIntrospection?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection;
}

export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionToTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_introspection: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionToTerraform(struct!.tagIntrospection),
  }
}


export function dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionToHclTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_introspection: {
      value: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct!.tagIntrospection),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression | cdktn.IResolvable | undefined) {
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
  private _tagIntrospection = new DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospectionOutputReference(this, "tag_introspection");
  public get tagIntrospection() {
    return this._tagIntrospection;
  }
  public putTagIntrospection(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionTagIntrospection) {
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
export interface DataDatabricksPolicyInfoColumnMaskUsing {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#alias DataDatabricksPolicyInfo#alias}
  */
  readonly alias?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#constant DataDatabricksPolicyInfo#constant}
  */
  readonly constant?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#function_arg_expression DataDatabricksPolicyInfo#function_arg_expression}
  */
  readonly functionArgExpression?: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression;
}

export function dataDatabricksPolicyInfoColumnMaskUsingToTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsing | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    constant: cdktn.stringToTerraform(struct!.constant),
    function_arg_expression: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionToTerraform(struct!.functionArgExpression),
  }
}


export function dataDatabricksPolicyInfoColumnMaskUsingToHclTerraform(struct?: DataDatabricksPolicyInfoColumnMaskUsing | cdktn.IResolvable): any {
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
      value: dataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionToHclTerraform(struct!.functionArgExpression),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoColumnMaskUsingOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfoColumnMaskUsing | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoColumnMaskUsing | cdktn.IResolvable | undefined) {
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
  private _functionArgExpression = new DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpressionOutputReference(this, "function_arg_expression");
  public get functionArgExpression() {
    return this._functionArgExpression;
  }
  public putFunctionArgExpression(value: DataDatabricksPolicyInfoColumnMaskUsingFunctionArgExpression) {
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

export class DataDatabricksPolicyInfoColumnMaskUsingList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfoColumnMaskUsing[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfoColumnMaskUsingOutputReference {
    return new DataDatabricksPolicyInfoColumnMaskUsingOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfoColumnMask {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#function_name DataDatabricksPolicyInfo#function_name}
  */
  readonly functionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#on_column DataDatabricksPolicyInfo#on_column}
  */
  readonly onColumn: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#using DataDatabricksPolicyInfo#using}
  */
  readonly using?: DataDatabricksPolicyInfoColumnMaskUsing[] | cdktn.IResolvable;
}

export function dataDatabricksPolicyInfoColumnMaskToTerraform(struct?: DataDatabricksPolicyInfoColumnMask): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    function_name: cdktn.stringToTerraform(struct!.functionName),
    on_column: cdktn.stringToTerraform(struct!.onColumn),
    using: cdktn.listMapper(dataDatabricksPolicyInfoColumnMaskUsingToTerraform, false)(struct!.using),
  }
}


export function dataDatabricksPolicyInfoColumnMaskToHclTerraform(struct?: DataDatabricksPolicyInfoColumnMask): any {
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
      value: cdktn.listMapperHcl(dataDatabricksPolicyInfoColumnMaskUsingToHclTerraform, false)(struct!.using),
      isBlock: true,
      type: "list",
      storageClassType: "DataDatabricksPolicyInfoColumnMaskUsingList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoColumnMaskOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoColumnMask | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoColumnMask | undefined) {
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
  private _using = new DataDatabricksPolicyInfoColumnMaskUsingList(this, "using", false);
  public get using() {
    return this._using;
  }
  public putUsing(value: DataDatabricksPolicyInfoColumnMaskUsing[] | cdktn.IResolvable) {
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
export interface DataDatabricksPolicyInfoDeny {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#privileges DataDatabricksPolicyInfo#privileges}
  */
  readonly privileges: string[];
}

export function dataDatabricksPolicyInfoDenyToTerraform(struct?: DataDatabricksPolicyInfoDeny): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    privileges: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.privileges),
  }
}


export function dataDatabricksPolicyInfoDenyToHclTerraform(struct?: DataDatabricksPolicyInfoDeny): any {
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

export class DataDatabricksPolicyInfoDenyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoDeny | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._privileges !== undefined) {
      hasAnyValues = true;
      internalValueResult.privileges = this._privileges;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfoDeny | undefined) {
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
export interface DataDatabricksPolicyInfoGovernedTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_key DataDatabricksPolicyInfo#tag_key}
  */
  readonly tagKey: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_value DataDatabricksPolicyInfo#tag_value}
  */
  readonly tagValue?: string;
}

export function dataDatabricksPolicyInfoGovernedTagsToTerraform(struct?: DataDatabricksPolicyInfoGovernedTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
    tag_value: cdktn.stringToTerraform(struct!.tagValue),
  }
}


export function dataDatabricksPolicyInfoGovernedTagsToHclTerraform(struct?: DataDatabricksPolicyInfoGovernedTags): any {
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

export class DataDatabricksPolicyInfoGovernedTagsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfoGovernedTags | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoGovernedTags | undefined) {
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

export class DataDatabricksPolicyInfoGovernedTagsList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfoGovernedTags[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfoGovernedTagsOutputReference {
    return new DataDatabricksPolicyInfoGovernedTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfoGrant {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#privileges DataDatabricksPolicyInfo#privileges}
  */
  readonly privileges: string[];
}

export function dataDatabricksPolicyInfoGrantToTerraform(struct?: DataDatabricksPolicyInfoGrant): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    privileges: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.privileges),
  }
}


export function dataDatabricksPolicyInfoGrantToHclTerraform(struct?: DataDatabricksPolicyInfoGrant): any {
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

export class DataDatabricksPolicyInfoGrantOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoGrant | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._privileges !== undefined) {
      hasAnyValues = true;
      internalValueResult.privileges = this._privileges;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfoGrant | undefined) {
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
export interface DataDatabricksPolicyInfoMatchColumns {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#alias DataDatabricksPolicyInfo#alias}
  */
  readonly alias?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#condition DataDatabricksPolicyInfo#condition}
  */
  readonly condition?: string;
}

export function dataDatabricksPolicyInfoMatchColumnsToTerraform(struct?: DataDatabricksPolicyInfoMatchColumns): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    condition: cdktn.stringToTerraform(struct!.condition),
  }
}


export function dataDatabricksPolicyInfoMatchColumnsToHclTerraform(struct?: DataDatabricksPolicyInfoMatchColumns): any {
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

export class DataDatabricksPolicyInfoMatchColumnsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfoMatchColumns | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoMatchColumns | undefined) {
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

export class DataDatabricksPolicyInfoMatchColumnsList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfoMatchColumns[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfoMatchColumnsOutputReference {
    return new DataDatabricksPolicyInfoMatchColumnsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfoProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#workspace_id DataDatabricksPolicyInfo#workspace_id}
  */
  readonly workspaceId?: string;
}

export function dataDatabricksPolicyInfoProviderConfigToTerraform(struct?: DataDatabricksPolicyInfoProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function dataDatabricksPolicyInfoProviderConfigToHclTerraform(struct?: DataDatabricksPolicyInfoProviderConfig | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoProviderConfig | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#column_alias DataDatabricksPolicyInfo#column_alias}
  */
  readonly columnAlias: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_key DataDatabricksPolicyInfo#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_alias: cdktn.stringToTerraform(struct!.columnAlias),
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_key DataDatabricksPolicyInfo#tag_key}
  */
  readonly tagKey: string;
}

export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_key: cdktn.stringToTerraform(struct!.tagKey),
  }
}


export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#column_tag_value DataDatabricksPolicyInfo#column_tag_value}
  */
  readonly columnTagValue?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_value DataDatabricksPolicyInfo#tag_value}
  */
  readonly tagValue?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue;
}

export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionToTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    column_tag_value: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToTerraform(struct!.columnTagValue),
    tag_value: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToTerraform(struct!.tagValue),
  }
}


export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    column_tag_value: {
      value: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueToHclTerraform(struct!.columnTagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue",
    },
    tag_value: {
      value: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueToHclTerraform(struct!.tagValue),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection | cdktn.IResolvable | undefined) {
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
  private _columnTagValue = new DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValueOutputReference(this, "column_tag_value");
  public get columnTagValue() {
    return this._columnTagValue;
  }
  public putColumnTagValue(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionColumnTagValue) {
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
  private _tagValue = new DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValueOutputReference(this, "tag_value");
  public get tagValue() {
    return this._tagValue;
  }
  public putTagValue(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionTagValue) {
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
export interface DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#tag_introspection DataDatabricksPolicyInfo#tag_introspection}
  */
  readonly tagIntrospection?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection;
}

export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionToTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tag_introspection: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionToTerraform(struct!.tagIntrospection),
  }
}


export function dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionToHclTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tag_introspection: {
      value: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionToHclTerraform(struct!.tagIntrospection),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression | cdktn.IResolvable | undefined) {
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
  private _tagIntrospection = new DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospectionOutputReference(this, "tag_introspection");
  public get tagIntrospection() {
    return this._tagIntrospection;
  }
  public putTagIntrospection(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionTagIntrospection) {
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
export interface DataDatabricksPolicyInfoRowFilterUsing {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#alias DataDatabricksPolicyInfo#alias}
  */
  readonly alias?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#constant DataDatabricksPolicyInfo#constant}
  */
  readonly constant?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#function_arg_expression DataDatabricksPolicyInfo#function_arg_expression}
  */
  readonly functionArgExpression?: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression;
}

export function dataDatabricksPolicyInfoRowFilterUsingToTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsing | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alias: cdktn.stringToTerraform(struct!.alias),
    constant: cdktn.stringToTerraform(struct!.constant),
    function_arg_expression: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionToTerraform(struct!.functionArgExpression),
  }
}


export function dataDatabricksPolicyInfoRowFilterUsingToHclTerraform(struct?: DataDatabricksPolicyInfoRowFilterUsing | cdktn.IResolvable): any {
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
      value: dataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionToHclTerraform(struct!.functionArgExpression),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoRowFilterUsingOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfoRowFilterUsing | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoRowFilterUsing | cdktn.IResolvable | undefined) {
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
  private _functionArgExpression = new DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpressionOutputReference(this, "function_arg_expression");
  public get functionArgExpression() {
    return this._functionArgExpression;
  }
  public putFunctionArgExpression(value: DataDatabricksPolicyInfoRowFilterUsingFunctionArgExpression) {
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

export class DataDatabricksPolicyInfoRowFilterUsingList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfoRowFilterUsing[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfoRowFilterUsingOutputReference {
    return new DataDatabricksPolicyInfoRowFilterUsingOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfoRowFilter {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#function_name DataDatabricksPolicyInfo#function_name}
  */
  readonly functionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#using DataDatabricksPolicyInfo#using}
  */
  readonly using?: DataDatabricksPolicyInfoRowFilterUsing[] | cdktn.IResolvable;
}

export function dataDatabricksPolicyInfoRowFilterToTerraform(struct?: DataDatabricksPolicyInfoRowFilter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    function_name: cdktn.stringToTerraform(struct!.functionName),
    using: cdktn.listMapper(dataDatabricksPolicyInfoRowFilterUsingToTerraform, false)(struct!.using),
  }
}


export function dataDatabricksPolicyInfoRowFilterToHclTerraform(struct?: DataDatabricksPolicyInfoRowFilter): any {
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
      value: cdktn.listMapperHcl(dataDatabricksPolicyInfoRowFilterUsingToHclTerraform, false)(struct!.using),
      isBlock: true,
      type: "list",
      storageClassType: "DataDatabricksPolicyInfoRowFilterUsingList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoRowFilterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoRowFilter | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoRowFilter | undefined) {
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
  private _using = new DataDatabricksPolicyInfoRowFilterUsingList(this, "using", false);
  public get using() {
    return this._using;
  }
  public putUsing(value: DataDatabricksPolicyInfoRowFilterUsing[] | cdktn.IResolvable) {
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
export interface DataDatabricksPolicyInfoServiceBuiltinLlmJudge {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#guardrail DataDatabricksPolicyInfo#guardrail}
  */
  readonly guardrail: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#model_service_name DataDatabricksPolicyInfo#model_service_name}
  */
  readonly modelServiceName: string;
}

export function dataDatabricksPolicyInfoServiceBuiltinLlmJudgeToTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltinLlmJudge | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    guardrail: cdktn.stringToTerraform(struct!.guardrail),
    model_service_name: cdktn.stringToTerraform(struct!.modelServiceName),
  }
}


export function dataDatabricksPolicyInfoServiceBuiltinLlmJudgeToHclTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltinLlmJudge | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoServiceBuiltinLlmJudgeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceBuiltinLlmJudge | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceBuiltinLlmJudge | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#classifier_name DataDatabricksPolicyInfo#classifier_name}
  */
  readonly classifierName: string;
}

export function dataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersToTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    classifier_name: cdktn.stringToTerraform(struct!.classifierName),
  }
}


export function dataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersToHclTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers): any {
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

export class DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._classifierName !== undefined) {
      hasAnyValues = true;
      internalValueResult.classifierName = this._classifierName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers | undefined) {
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

export class DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersOutputReference {
    return new DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksPolicyInfoServiceBuiltinSensitiveData {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#action DataDatabricksPolicyInfo#action}
  */
  readonly action: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#classifiers DataDatabricksPolicyInfo#classifiers}
  */
  readonly classifiers: DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers[] | cdktn.IResolvable;
}

export function dataDatabricksPolicyInfoServiceBuiltinSensitiveDataToTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltinSensitiveData | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    action: cdktn.stringToTerraform(struct!.action),
    classifiers: cdktn.listMapper(dataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersToTerraform, false)(struct!.classifiers),
  }
}


export function dataDatabricksPolicyInfoServiceBuiltinSensitiveDataToHclTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltinSensitiveData | cdktn.IResolvable): any {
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
      value: cdktn.listMapperHcl(dataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersToHclTerraform, false)(struct!.classifiers),
      isBlock: true,
      type: "list",
      storageClassType: "DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoServiceBuiltinSensitiveDataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceBuiltinSensitiveData | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceBuiltinSensitiveData | cdktn.IResolvable | undefined) {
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
  private _classifiers = new DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiersList(this, "classifiers", false);
  public get classifiers() {
    return this._classifiers;
  }
  public putClassifiers(value: DataDatabricksPolicyInfoServiceBuiltinSensitiveDataClassifiers[] | cdktn.IResolvable) {
    this._classifiers.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get classifiersInput() {
    return this._classifiers.internalValue;
  }
}
export interface DataDatabricksPolicyInfoServiceBuiltin {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#llm_judge DataDatabricksPolicyInfo#llm_judge}
  */
  readonly llmJudge?: DataDatabricksPolicyInfoServiceBuiltinLlmJudge;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#sensitive_data DataDatabricksPolicyInfo#sensitive_data}
  */
  readonly sensitiveData?: DataDatabricksPolicyInfoServiceBuiltinSensitiveData;
}

export function dataDatabricksPolicyInfoServiceBuiltinToTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltin | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    llm_judge: dataDatabricksPolicyInfoServiceBuiltinLlmJudgeToTerraform(struct!.llmJudge),
    sensitive_data: dataDatabricksPolicyInfoServiceBuiltinSensitiveDataToTerraform(struct!.sensitiveData),
  }
}


export function dataDatabricksPolicyInfoServiceBuiltinToHclTerraform(struct?: DataDatabricksPolicyInfoServiceBuiltin | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    llm_judge: {
      value: dataDatabricksPolicyInfoServiceBuiltinLlmJudgeToHclTerraform(struct!.llmJudge),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceBuiltinLlmJudge",
    },
    sensitive_data: {
      value: dataDatabricksPolicyInfoServiceBuiltinSensitiveDataToHclTerraform(struct!.sensitiveData),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceBuiltinSensitiveData",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoServiceBuiltinOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceBuiltin | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceBuiltin | cdktn.IResolvable | undefined) {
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
  private _llmJudge = new DataDatabricksPolicyInfoServiceBuiltinLlmJudgeOutputReference(this, "llm_judge");
  public get llmJudge() {
    return this._llmJudge;
  }
  public putLlmJudge(value: DataDatabricksPolicyInfoServiceBuiltinLlmJudge) {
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
  private _sensitiveData = new DataDatabricksPolicyInfoServiceBuiltinSensitiveDataOutputReference(this, "sensitive_data");
  public get sensitiveData() {
    return this._sensitiveData;
  }
  public putSensitiveData(value: DataDatabricksPolicyInfoServiceBuiltinSensitiveData) {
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
export interface DataDatabricksPolicyInfoServiceConversationWindow {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#max_turns DataDatabricksPolicyInfo#max_turns}
  */
  readonly maxTurns?: number;
}

export function dataDatabricksPolicyInfoServiceConversationWindowToTerraform(struct?: DataDatabricksPolicyInfoServiceConversationWindow | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_turns: cdktn.numberToTerraform(struct!.maxTurns),
  }
}


export function dataDatabricksPolicyInfoServiceConversationWindowToHclTerraform(struct?: DataDatabricksPolicyInfoServiceConversationWindow | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoServiceConversationWindowOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceConversationWindow | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceConversationWindow | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoServiceCustomLlmJudge {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#action DataDatabricksPolicyInfo#action}
  */
  readonly action: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#model_service_name DataDatabricksPolicyInfo#model_service_name}
  */
  readonly modelServiceName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#prompt DataDatabricksPolicyInfo#prompt}
  */
  readonly prompt: string;
}

export function dataDatabricksPolicyInfoServiceCustomLlmJudgeToTerraform(struct?: DataDatabricksPolicyInfoServiceCustomLlmJudge | cdktn.IResolvable): any {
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


export function dataDatabricksPolicyInfoServiceCustomLlmJudgeToHclTerraform(struct?: DataDatabricksPolicyInfoServiceCustomLlmJudge | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoServiceCustomLlmJudgeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceCustomLlmJudge | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceCustomLlmJudge | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoServiceCustomPythonFunction {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#config DataDatabricksPolicyInfo#config}
  */
  readonly config?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#function_name DataDatabricksPolicyInfo#function_name}
  */
  readonly functionName: string;
}

export function dataDatabricksPolicyInfoServiceCustomPythonFunctionToTerraform(struct?: DataDatabricksPolicyInfoServiceCustomPythonFunction | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    config: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.config),
    function_name: cdktn.stringToTerraform(struct!.functionName),
  }
}


export function dataDatabricksPolicyInfoServiceCustomPythonFunctionToHclTerraform(struct?: DataDatabricksPolicyInfoServiceCustomPythonFunction | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoServiceCustomPythonFunctionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceCustomPythonFunction | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceCustomPythonFunction | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoServiceCustomSqlFunction {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#function_name DataDatabricksPolicyInfo#function_name}
  */
  readonly functionName: string;
}

export function dataDatabricksPolicyInfoServiceCustomSqlFunctionToTerraform(struct?: DataDatabricksPolicyInfoServiceCustomSqlFunction | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    function_name: cdktn.stringToTerraform(struct!.functionName),
  }
}


export function dataDatabricksPolicyInfoServiceCustomSqlFunctionToHclTerraform(struct?: DataDatabricksPolicyInfoServiceCustomSqlFunction | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoServiceCustomSqlFunctionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceCustomSqlFunction | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceCustomSqlFunction | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoServiceCustom {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#llm_judge DataDatabricksPolicyInfo#llm_judge}
  */
  readonly llmJudge?: DataDatabricksPolicyInfoServiceCustomLlmJudge;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#python_function DataDatabricksPolicyInfo#python_function}
  */
  readonly pythonFunction?: DataDatabricksPolicyInfoServiceCustomPythonFunction;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#sql_function DataDatabricksPolicyInfo#sql_function}
  */
  readonly sqlFunction?: DataDatabricksPolicyInfoServiceCustomSqlFunction;
}

export function dataDatabricksPolicyInfoServiceCustomToTerraform(struct?: DataDatabricksPolicyInfoServiceCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    llm_judge: dataDatabricksPolicyInfoServiceCustomLlmJudgeToTerraform(struct!.llmJudge),
    python_function: dataDatabricksPolicyInfoServiceCustomPythonFunctionToTerraform(struct!.pythonFunction),
    sql_function: dataDatabricksPolicyInfoServiceCustomSqlFunctionToTerraform(struct!.sqlFunction),
  }
}


export function dataDatabricksPolicyInfoServiceCustomToHclTerraform(struct?: DataDatabricksPolicyInfoServiceCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    llm_judge: {
      value: dataDatabricksPolicyInfoServiceCustomLlmJudgeToHclTerraform(struct!.llmJudge),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceCustomLlmJudge",
    },
    python_function: {
      value: dataDatabricksPolicyInfoServiceCustomPythonFunctionToHclTerraform(struct!.pythonFunction),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceCustomPythonFunction",
    },
    sql_function: {
      value: dataDatabricksPolicyInfoServiceCustomSqlFunctionToHclTerraform(struct!.sqlFunction),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceCustomSqlFunction",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksPolicyInfoServiceCustomOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceCustom | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceCustom | cdktn.IResolvable | undefined) {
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
  private _llmJudge = new DataDatabricksPolicyInfoServiceCustomLlmJudgeOutputReference(this, "llm_judge");
  public get llmJudge() {
    return this._llmJudge;
  }
  public putLlmJudge(value: DataDatabricksPolicyInfoServiceCustomLlmJudge) {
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
  private _pythonFunction = new DataDatabricksPolicyInfoServiceCustomPythonFunctionOutputReference(this, "python_function");
  public get pythonFunction() {
    return this._pythonFunction;
  }
  public putPythonFunction(value: DataDatabricksPolicyInfoServiceCustomPythonFunction) {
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
  private _sqlFunction = new DataDatabricksPolicyInfoServiceCustomSqlFunctionOutputReference(this, "sql_function");
  public get sqlFunction() {
    return this._sqlFunction;
  }
  public putSqlFunction(value: DataDatabricksPolicyInfoServiceCustomSqlFunction) {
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
export interface DataDatabricksPolicyInfoServiceExternal {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#connection_name DataDatabricksPolicyInfo#connection_name}
  */
  readonly connectionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#path DataDatabricksPolicyInfo#path}
  */
  readonly path?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#policy_config DataDatabricksPolicyInfo#policy_config}
  */
  readonly policyConfig?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#timeout DataDatabricksPolicyInfo#timeout}
  */
  readonly timeout?: string;
}

export function dataDatabricksPolicyInfoServiceExternalToTerraform(struct?: DataDatabricksPolicyInfoServiceExternal | cdktn.IResolvable): any {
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


export function dataDatabricksPolicyInfoServiceExternalToHclTerraform(struct?: DataDatabricksPolicyInfoServiceExternal | cdktn.IResolvable): any {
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

export class DataDatabricksPolicyInfoServiceExternalOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoServiceExternal | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoServiceExternal | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksPolicyInfoService {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#builtin DataDatabricksPolicyInfo#builtin}
  */
  readonly builtin?: DataDatabricksPolicyInfoServiceBuiltin;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#conversation_window DataDatabricksPolicyInfo#conversation_window}
  */
  readonly conversationWindow?: DataDatabricksPolicyInfoServiceConversationWindow;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#custom DataDatabricksPolicyInfo#custom}
  */
  readonly custom?: DataDatabricksPolicyInfoServiceCustom;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#external DataDatabricksPolicyInfo#external}
  */
  readonly external?: DataDatabricksPolicyInfoServiceExternal;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#mode DataDatabricksPolicyInfo#mode}
  */
  readonly mode: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#phases DataDatabricksPolicyInfo#phases}
  */
  readonly phases?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#rank DataDatabricksPolicyInfo#rank}
  */
  readonly rank?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#stream_mode DataDatabricksPolicyInfo#stream_mode}
  */
  readonly streamMode?: string;
}

export function dataDatabricksPolicyInfoServiceToTerraform(struct?: DataDatabricksPolicyInfoService): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    builtin: dataDatabricksPolicyInfoServiceBuiltinToTerraform(struct!.builtin),
    conversation_window: dataDatabricksPolicyInfoServiceConversationWindowToTerraform(struct!.conversationWindow),
    custom: dataDatabricksPolicyInfoServiceCustomToTerraform(struct!.custom),
    external: dataDatabricksPolicyInfoServiceExternalToTerraform(struct!.external),
    mode: cdktn.stringToTerraform(struct!.mode),
    phases: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.phases),
    rank: cdktn.numberToTerraform(struct!.rank),
    stream_mode: cdktn.stringToTerraform(struct!.streamMode),
  }
}


export function dataDatabricksPolicyInfoServiceToHclTerraform(struct?: DataDatabricksPolicyInfoService): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    builtin: {
      value: dataDatabricksPolicyInfoServiceBuiltinToHclTerraform(struct!.builtin),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceBuiltin",
    },
    conversation_window: {
      value: dataDatabricksPolicyInfoServiceConversationWindowToHclTerraform(struct!.conversationWindow),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceConversationWindow",
    },
    custom: {
      value: dataDatabricksPolicyInfoServiceCustomToHclTerraform(struct!.custom),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceCustom",
    },
    external: {
      value: dataDatabricksPolicyInfoServiceExternalToHclTerraform(struct!.external),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksPolicyInfoServiceExternal",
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

export class DataDatabricksPolicyInfoServiceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksPolicyInfoService | undefined {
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

  public set internalValue(value: DataDatabricksPolicyInfoService | undefined) {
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
  private _builtin = new DataDatabricksPolicyInfoServiceBuiltinOutputReference(this, "builtin");
  public get builtin() {
    return this._builtin;
  }
  public putBuiltin(value: DataDatabricksPolicyInfoServiceBuiltin) {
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
  private _conversationWindow = new DataDatabricksPolicyInfoServiceConversationWindowOutputReference(this, "conversation_window");
  public get conversationWindow() {
    return this._conversationWindow;
  }
  public putConversationWindow(value: DataDatabricksPolicyInfoServiceConversationWindow) {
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
  private _custom = new DataDatabricksPolicyInfoServiceCustomOutputReference(this, "custom");
  public get custom() {
    return this._custom;
  }
  public putCustom(value: DataDatabricksPolicyInfoServiceCustom) {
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
  private _external = new DataDatabricksPolicyInfoServiceExternalOutputReference(this, "external");
  public get external() {
    return this._external;
  }
  public putExternal(value: DataDatabricksPolicyInfoServiceExternal) {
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

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info databricks_policy_info}
*/
export class DataDatabricksPolicyInfo extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_policy_info";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataDatabricksPolicyInfo resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataDatabricksPolicyInfo to import
  * @param importFromId The id of the existing DataDatabricksPolicyInfo that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataDatabricksPolicyInfo to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_policy_info", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.147.1/docs/data-sources/policy_info databricks_policy_info} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataDatabricksPolicyInfoConfig
  */
  public constructor(scope: Construct, id: string, config: DataDatabricksPolicyInfoConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_policy_info',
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
    this._onSecurableFullname = config.onSecurableFullname;
    this._onSecurableType = config.onSecurableType;
    this._providerConfig.internalValue = config.providerConfig;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // column_mask - computed: true, optional: false, required: false
  private _columnMask = new DataDatabricksPolicyInfoColumnMaskOutputReference(this, "column_mask");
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
  private _deny = new DataDatabricksPolicyInfoDenyOutputReference(this, "deny");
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
  private _governedTags = new DataDatabricksPolicyInfoGovernedTagsList(this, "governed_tags", false);
  public get governedTags() {
    return this._governedTags;
  }

  // grant - computed: true, optional: false, required: false
  private _grant = new DataDatabricksPolicyInfoGrantOutputReference(this, "grant");
  public get grant() {
    return this._grant;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // match_columns - computed: true, optional: false, required: false
  private _matchColumns = new DataDatabricksPolicyInfoMatchColumnsList(this, "match_columns", false);
  public get matchColumns() {
    return this._matchColumns;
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

  // policy_type - computed: true, optional: false, required: false
  public get policyType() {
    return this.getStringAttribute('policy_type');
  }

  // provider_config - computed: false, optional: true, required: false
  private _providerConfig = new DataDatabricksPolicyInfoProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: DataDatabricksPolicyInfoProviderConfig) {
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
  private _rowFilter = new DataDatabricksPolicyInfoRowFilterOutputReference(this, "row_filter");
  public get rowFilter() {
    return this._rowFilter;
  }

  // service - computed: true, optional: false, required: false
  private _service = new DataDatabricksPolicyInfoServiceOutputReference(this, "service");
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      name: cdktn.stringToTerraform(this._name),
      on_securable_fullname: cdktn.stringToTerraform(this._onSecurableFullname),
      on_securable_type: cdktn.stringToTerraform(this._onSecurableType),
      provider_config: dataDatabricksPolicyInfoProviderConfigToTerraform(this._providerConfig.internalValue),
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
        value: dataDatabricksPolicyInfoProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "DataDatabricksPolicyInfoProviderConfig",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

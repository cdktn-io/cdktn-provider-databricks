/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataDatabricksLakewatchContentLibraryRulesConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#page_size DataDatabricksLakewatchContentLibraryRules#page_size}
  */
  readonly pageSize?: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#provider_config DataDatabricksLakewatchContentLibraryRules#provider_config}
  */
  readonly providerConfig?: DataDatabricksLakewatchContentLibraryRulesProviderConfig;
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#workspace_id DataDatabricksLakewatchContentLibraryRules#workspace_id}
  */
  readonly workspaceId?: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfigToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfigToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig | cdktn.IResolvable): any {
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

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig | cdktn.IResolvable | undefined) {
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
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#notebook DataDatabricksLakewatchContentLibraryRules#notebook}
  */
  readonly notebook: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#options DataDatabricksLakewatchContentLibraryRules#options}
  */
  readonly options?: { [key: string]: string };
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustomToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    notebook: cdktn.stringToTerraform(struct!.notebook),
    options: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.options),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustomToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    notebook: {
      value: cdktn.stringToHclTerraform(struct!.notebook),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    options: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.options),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustomOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._notebook !== undefined) {
      hasAnyValues = true;
      internalValueResult.notebook = this._notebook;
    }
    if (this._options !== undefined) {
      hasAnyValues = true;
      internalValueResult.options = this._options;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._notebook = undefined;
      this._options = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._notebook = value.notebook;
      this._options = value.options;
    }
  }

  // notebook - computed: true, optional: false, required: true
  private _notebook?: string; 
  public get notebook() {
    return this.getStringAttribute('notebook');
  }
  public set notebook(value: string) {
    this._notebook = value;
  }
  // Temporarily expose input value. Use with caution.
  public get notebookInput() {
    return this._notebook;
  }

  // options - computed: true, optional: true, required: false
  private _options?: { [key: string]: string }; 
  public get options() {
    return this.getStringMapAttribute('options');
  }
  public set options(value: { [key: string]: string }) {
    this._options = value;
  }
  public resetOptions() {
    this._options = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get optionsInput() {
    return this._options;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#default_catalog_name DataDatabricksLakewatchContentLibraryRules#default_catalog_name}
  */
  readonly defaultCatalogName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#default_schema_name DataDatabricksLakewatchContentLibraryRules#default_schema_name}
  */
  readonly defaultSchemaName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#query DataDatabricksLakewatchContentLibraryRules#query}
  */
  readonly query: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSqlToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    default_catalog_name: cdktn.stringToTerraform(struct!.defaultCatalogName),
    default_schema_name: cdktn.stringToTerraform(struct!.defaultSchemaName),
    query: cdktn.stringToTerraform(struct!.query),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSqlToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    default_catalog_name: {
      value: cdktn.stringToHclTerraform(struct!.defaultCatalogName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    default_schema_name: {
      value: cdktn.stringToHclTerraform(struct!.defaultSchemaName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    query: {
      value: cdktn.stringToHclTerraform(struct!.query),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSqlOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._defaultCatalogName !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultCatalogName = this._defaultCatalogName;
    }
    if (this._defaultSchemaName !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultSchemaName = this._defaultSchemaName;
    }
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._defaultCatalogName = undefined;
      this._defaultSchemaName = undefined;
      this._query = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._defaultCatalogName = value.defaultCatalogName;
      this._defaultSchemaName = value.defaultSchemaName;
      this._query = value.query;
    }
  }

  // default_catalog_name - computed: true, optional: true, required: false
  private _defaultCatalogName?: string; 
  public get defaultCatalogName() {
    return this.getStringAttribute('default_catalog_name');
  }
  public set defaultCatalogName(value: string) {
    this._defaultCatalogName = value;
  }
  public resetDefaultCatalogName() {
    this._defaultCatalogName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultCatalogNameInput() {
    return this._defaultCatalogName;
  }

  // default_schema_name - computed: true, optional: true, required: false
  private _defaultSchemaName?: string; 
  public get defaultSchemaName() {
    return this.getStringAttribute('default_schema_name');
  }
  public set defaultSchemaName(value: string) {
    this._defaultSchemaName = value;
  }
  public resetDefaultSchemaName() {
    this._defaultSchemaName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultSchemaNameInput() {
    return this._defaultSchemaName;
  }

  // query - computed: true, optional: false, required: true
  private _query?: string; 
  public get query() {
    return this.getStringAttribute('query');
  }
  public set query(value: string) {
    this._query = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatch {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#custom DataDatabricksLakewatchContentLibraryRules#custom}
  */
  readonly custom?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#sql DataDatabricksLakewatchContentLibraryRules#sql}
  */
  readonly sql?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#warehouse_id DataDatabricksLakewatchContentLibraryRules#warehouse_id}
  */
  readonly warehouseId?: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustomToTerraform(struct!.custom),
    sql: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSqlToTerraform(struct!.sql),
    warehouse_id: cdktn.stringToTerraform(struct!.warehouseId),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatch): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    custom: {
      value: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustomToHclTerraform(struct!.custom),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom",
    },
    sql: {
      value: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSqlToHclTerraform(struct!.sql),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql",
    },
    warehouse_id: {
      value: cdktn.stringToHclTerraform(struct!.warehouseId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatch | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._custom?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.custom = this._custom?.internalValue;
    }
    if (this._sql?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.sql = this._sql?.internalValue;
    }
    if (this._warehouseId !== undefined) {
      hasAnyValues = true;
      internalValueResult.warehouseId = this._warehouseId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatch | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._custom.internalValue = undefined;
      this._sql.internalValue = undefined;
      this._warehouseId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._custom.internalValue = value.custom;
      this._sql.internalValue = value.sql;
      this._warehouseId = value.warehouseId;
    }
  }

  // custom - computed: true, optional: true, required: false
  private _custom = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustomOutputReference(this, "custom");
  public get custom() {
    return this._custom;
  }
  public putCustom(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchCustom) {
    this._custom.internalValue = value;
  }
  public resetCustom() {
    this._custom.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customInput() {
    return this._custom.internalValue;
  }

  // sql - computed: true, optional: true, required: false
  private _sql = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSqlOutputReference(this, "sql");
  public get sql() {
    return this._sql;
  }
  public putSql(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchSql) {
    this._sql.internalValue = value;
  }
  public resetSql() {
    this._sql.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sqlInput() {
    return this._sql.internalValue;
  }

  // warehouse_id - computed: true, optional: true, required: false
  private _warehouseId?: string; 
  public get warehouseId() {
    return this.getStringAttribute('warehouse_id');
  }
  public set warehouseId(value: string) {
    this._warehouseId = value;
  }
  public resetWarehouseId() {
    this._warehouseId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get warehouseIdInput() {
    return this._warehouseId;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitre {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#sub_technique DataDatabricksLakewatchContentLibraryRules#sub_technique}
  */
  readonly subTechnique?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#sub_technique_id DataDatabricksLakewatchContentLibraryRules#sub_technique_id}
  */
  readonly subTechniqueId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#tactic DataDatabricksLakewatchContentLibraryRules#tactic}
  */
  readonly tactic?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#taxonomy DataDatabricksLakewatchContentLibraryRules#taxonomy}
  */
  readonly taxonomy?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#technique DataDatabricksLakewatchContentLibraryRules#technique}
  */
  readonly technique?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#technique_id DataDatabricksLakewatchContentLibraryRules#technique_id}
  */
  readonly techniqueId?: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitre): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    sub_technique: cdktn.stringToTerraform(struct!.subTechnique),
    sub_technique_id: cdktn.stringToTerraform(struct!.subTechniqueId),
    tactic: cdktn.stringToTerraform(struct!.tactic),
    taxonomy: cdktn.stringToTerraform(struct!.taxonomy),
    technique: cdktn.stringToTerraform(struct!.technique),
    technique_id: cdktn.stringToTerraform(struct!.techniqueId),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitre): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    sub_technique: {
      value: cdktn.stringToHclTerraform(struct!.subTechnique),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sub_technique_id: {
      value: cdktn.stringToHclTerraform(struct!.subTechniqueId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tactic: {
      value: cdktn.stringToHclTerraform(struct!.tactic),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    taxonomy: {
      value: cdktn.stringToHclTerraform(struct!.taxonomy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    technique: {
      value: cdktn.stringToHclTerraform(struct!.technique),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    technique_id: {
      value: cdktn.stringToHclTerraform(struct!.techniqueId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitre | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._subTechnique !== undefined) {
      hasAnyValues = true;
      internalValueResult.subTechnique = this._subTechnique;
    }
    if (this._subTechniqueId !== undefined) {
      hasAnyValues = true;
      internalValueResult.subTechniqueId = this._subTechniqueId;
    }
    if (this._tactic !== undefined) {
      hasAnyValues = true;
      internalValueResult.tactic = this._tactic;
    }
    if (this._taxonomy !== undefined) {
      hasAnyValues = true;
      internalValueResult.taxonomy = this._taxonomy;
    }
    if (this._technique !== undefined) {
      hasAnyValues = true;
      internalValueResult.technique = this._technique;
    }
    if (this._techniqueId !== undefined) {
      hasAnyValues = true;
      internalValueResult.techniqueId = this._techniqueId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitre | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._subTechnique = undefined;
      this._subTechniqueId = undefined;
      this._tactic = undefined;
      this._taxonomy = undefined;
      this._technique = undefined;
      this._techniqueId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._subTechnique = value.subTechnique;
      this._subTechniqueId = value.subTechniqueId;
      this._tactic = value.tactic;
      this._taxonomy = value.taxonomy;
      this._technique = value.technique;
      this._techniqueId = value.techniqueId;
    }
  }

  // sub_technique - computed: true, optional: true, required: false
  private _subTechnique?: string; 
  public get subTechnique() {
    return this.getStringAttribute('sub_technique');
  }
  public set subTechnique(value: string) {
    this._subTechnique = value;
  }
  public resetSubTechnique() {
    this._subTechnique = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subTechniqueInput() {
    return this._subTechnique;
  }

  // sub_technique_id - computed: true, optional: true, required: false
  private _subTechniqueId?: string; 
  public get subTechniqueId() {
    return this.getStringAttribute('sub_technique_id');
  }
  public set subTechniqueId(value: string) {
    this._subTechniqueId = value;
  }
  public resetSubTechniqueId() {
    this._subTechniqueId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subTechniqueIdInput() {
    return this._subTechniqueId;
  }

  // tactic - computed: true, optional: true, required: false
  private _tactic?: string; 
  public get tactic() {
    return this.getStringAttribute('tactic');
  }
  public set tactic(value: string) {
    this._tactic = value;
  }
  public resetTactic() {
    this._tactic = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tacticInput() {
    return this._tactic;
  }

  // taxonomy - computed: true, optional: true, required: false
  private _taxonomy?: string; 
  public get taxonomy() {
    return this.getStringAttribute('taxonomy');
  }
  public set taxonomy(value: string) {
    this._taxonomy = value;
  }
  public resetTaxonomy() {
    this._taxonomy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get taxonomyInput() {
    return this._taxonomy;
  }

  // technique - computed: true, optional: true, required: false
  private _technique?: string; 
  public get technique() {
    return this.getStringAttribute('technique');
  }
  public set technique(value: string) {
    this._technique = value;
  }
  public resetTechnique() {
    this._technique = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get techniqueInput() {
    return this._technique;
  }

  // technique_id - computed: true, optional: true, required: false
  private _techniqueId?: string; 
  public get techniqueId() {
    return this.getStringAttribute('technique_id');
  }
  public set techniqueId(value: string) {
    this._techniqueId = value;
  }
  public resetTechniqueId() {
    this._techniqueId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get techniqueIdInput() {
    return this._techniqueId;
  }
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitre[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreOutputReference {
    return new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutput {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#context DataDatabricksLakewatchContentLibraryRules#context}
  */
  readonly context?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#default_context DataDatabricksLakewatchContentLibraryRules#default_context}
  */
  readonly defaultContext?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#event_time_column DataDatabricksLakewatchContentLibraryRules#event_time_column}
  */
  readonly eventTimeColumn?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#summary DataDatabricksLakewatchContentLibraryRules#summary}
  */
  readonly summary?: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutputToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    context: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.context),
    default_context: cdktn.booleanToTerraform(struct!.defaultContext),
    event_time_column: cdktn.stringToTerraform(struct!.eventTimeColumn),
    summary: cdktn.stringToTerraform(struct!.summary),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutputToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutput): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    context: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.context),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    default_context: {
      value: cdktn.booleanToHclTerraform(struct!.defaultContext),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    event_time_column: {
      value: cdktn.stringToHclTerraform(struct!.eventTimeColumn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    summary: {
      value: cdktn.stringToHclTerraform(struct!.summary),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutputOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutput | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._context !== undefined) {
      hasAnyValues = true;
      internalValueResult.context = this._context;
    }
    if (this._defaultContext !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultContext = this._defaultContext;
    }
    if (this._eventTimeColumn !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventTimeColumn = this._eventTimeColumn;
    }
    if (this._summary !== undefined) {
      hasAnyValues = true;
      internalValueResult.summary = this._summary;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutput | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._context = undefined;
      this._defaultContext = undefined;
      this._eventTimeColumn = undefined;
      this._summary = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._context = value.context;
      this._defaultContext = value.defaultContext;
      this._eventTimeColumn = value.eventTimeColumn;
      this._summary = value.summary;
    }
  }

  // context - computed: true, optional: true, required: false
  private _context?: { [key: string]: string }; 
  public get context() {
    return this.getStringMapAttribute('context');
  }
  public set context(value: { [key: string]: string }) {
    this._context = value;
  }
  public resetContext() {
    this._context = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextInput() {
    return this._context;
  }

  // default_context - computed: true, optional: true, required: false
  private _defaultContext?: boolean | cdktn.IResolvable; 
  public get defaultContext() {
    return this.getBooleanAttribute('default_context');
  }
  public set defaultContext(value: boolean | cdktn.IResolvable) {
    this._defaultContext = value;
  }
  public resetDefaultContext() {
    this._defaultContext = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultContextInput() {
    return this._defaultContext;
  }

  // event_time_column - computed: true, optional: true, required: false
  private _eventTimeColumn?: string; 
  public get eventTimeColumn() {
    return this.getStringAttribute('event_time_column');
  }
  public set eventTimeColumn(value: string) {
    this._eventTimeColumn = value;
  }
  public resetEventTimeColumn() {
    this._eventTimeColumn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventTimeColumnInput() {
    return this._eventTimeColumn;
  }

  // summary - computed: true, optional: true, required: false
  private _summary?: string; 
  public get summary() {
    return this.getStringAttribute('summary');
  }
  public set summary(value: string) {
    this._summary = value;
  }
  public resetSummary() {
    this._summary = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get summaryInput() {
    return this._summary;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateSchedule {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#at_least_every DataDatabricksLakewatchContentLibraryRules#at_least_every}
  */
  readonly atLeastEvery?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#cron_expression DataDatabricksLakewatchContentLibraryRules#cron_expression}
  */
  readonly cronExpression?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#enabled DataDatabricksLakewatchContentLibraryRules#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateScheduleToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateSchedule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    at_least_every: cdktn.stringToTerraform(struct!.atLeastEvery),
    cron_expression: cdktn.stringToTerraform(struct!.cronExpression),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateScheduleToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateSchedule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    at_least_every: {
      value: cdktn.stringToHclTerraform(struct!.atLeastEvery),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    cron_expression: {
      value: cdktn.stringToHclTerraform(struct!.cronExpression),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateScheduleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateSchedule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._atLeastEvery !== undefined) {
      hasAnyValues = true;
      internalValueResult.atLeastEvery = this._atLeastEvery;
    }
    if (this._cronExpression !== undefined) {
      hasAnyValues = true;
      internalValueResult.cronExpression = this._cronExpression;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateSchedule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._atLeastEvery = undefined;
      this._cronExpression = undefined;
      this._enabled = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._atLeastEvery = value.atLeastEvery;
      this._cronExpression = value.cronExpression;
      this._enabled = value.enabled;
    }
  }

  // at_least_every - computed: true, optional: true, required: false
  private _atLeastEvery?: string; 
  public get atLeastEvery() {
    return this.getStringAttribute('at_least_every');
  }
  public set atLeastEvery(value: string) {
    this._atLeastEvery = value;
  }
  public resetAtLeastEvery() {
    this._atLeastEvery = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get atLeastEveryInput() {
    return this._atLeastEvery;
  }

  // cron_expression - computed: true, optional: true, required: false
  private _cronExpression?: string; 
  public get cronExpression() {
    return this.getStringAttribute('cron_expression');
  }
  public set cronExpression(value: string) {
    this._cronExpression = value;
  }
  public resetCronExpression() {
    this._cronExpression = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cronExpressionInput() {
    return this._cronExpression;
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#expression DataDatabricksLakewatchContentLibraryRules#expression}
  */
  readonly expression: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicateToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    expression: cdktn.stringToTerraform(struct!.expression),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicateToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    expression: {
      value: cdktn.stringToHclTerraform(struct!.expression),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicateOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._expression !== undefined) {
      hasAnyValues = true;
      internalValueResult.expression = this._expression;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._expression = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._expression = value.expression;
    }
  }

  // expression - computed: true, optional: false, required: true
  private _expression?: string; 
  public get expression() {
    return this.getStringAttribute('expression');
  }
  public set expression(value: string) {
    this._expression = value;
  }
  // Temporarily expose input value. Use with caution.
  public get expressionInput() {
    return this._expression;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#table DataDatabricksLakewatchContentLibraryRules#table}
  */
  readonly table: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSourceToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    table: cdktn.stringToTerraform(struct!.table),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSourceToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    table: {
      value: cdktn.stringToHclTerraform(struct!.table),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._table !== undefined) {
      hasAnyValues = true;
      internalValueResult.table = this._table;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._table = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._table = value.table;
    }
  }

  // table - computed: true, optional: false, required: true
  private _table?: string; 
  public get table() {
    return this.getStringAttribute('table');
  }
  public set table(value: string) {
    this._table = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableInput() {
    return this._table;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreaming {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#predicate DataDatabricksLakewatchContentLibraryRules#predicate}
  */
  readonly predicate: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#source DataDatabricksLakewatchContentLibraryRules#source}
  */
  readonly source: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreaming): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    predicate: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicateToTerraform(struct!.predicate),
    source: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSourceToTerraform(struct!.source),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreaming): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    predicate: {
      value: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicateToHclTerraform(struct!.predicate),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate",
    },
    source: {
      value: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSourceToHclTerraform(struct!.source),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreaming | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._predicate?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.predicate = this._predicate?.internalValue;
    }
    if (this._source?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreaming | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._predicate.internalValue = undefined;
      this._source.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._predicate.internalValue = value.predicate;
      this._source.internalValue = value.source;
    }
  }

  // predicate - computed: true, optional: false, required: true
  private _predicate = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicateOutputReference(this, "predicate");
  public get predicate() {
    return this._predicate;
  }
  public putPredicate(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingPredicate) {
    this._predicate.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get predicateInput() {
    return this._predicate.internalValue;
  }

  // source - computed: true, optional: false, required: true
  private _source = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSourceOutputReference(this, "source");
  public get source() {
    return this._source;
  }
  public putSource(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingSource) {
    this._source.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source.internalValue;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParameters {
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParameters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParameters): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectKey the key of this item in the map
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
    super(terraformResource, terraformAttribute, false, complexObjectKey);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParameters | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParameters | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // display_name - computed: true, optional: false, required: false
  public get displayName() {
    return this.getStringAttribute('display_name');
  }

  // parser_ids - computed: true, optional: false, required: false
  public get parserIds() {
    return this.getListAttribute('parser_ids');
  }
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersMap extends cdktn.ComplexMap {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute);
  }

  /**
  * @param key the key of the item to return
  */
  public get(key: string): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersOutputReference {
    return new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersOutputReference(this.terraformResource, this.terraformAttribute, key);
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerange {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#extend_lookback DataDatabricksLakewatchContentLibraryRules#extend_lookback}
  */
  readonly extendLookback?: string;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerangeToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    extend_lookback: cdktn.stringToTerraform(struct!.extendLookback),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerangeToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerange): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    extend_lookback: {
      value: cdktn.stringToHclTerraform(struct!.extendLookback),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerangeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerange | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._extendLookback !== undefined) {
      hasAnyValues = true;
      internalValueResult.extendLookback = this._extendLookback;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerange | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._extendLookback = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._extendLookback = value.extendLookback;
    }
  }

  // extend_lookback - computed: true, optional: true, required: false
  private _extendLookback?: string; 
  public get extendLookback() {
    return this.getStringAttribute('extend_lookback');
  }
  public set extendLookback(value: string) {
    this._extendLookback = value;
  }
  public resetExtendLookback() {
    this._extendLookback = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get extendLookbackInput() {
    return this._extendLookback;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplate {
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplate): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplate): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplate | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplate | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // annotations - computed: true, optional: false, required: false
  private _annotations = new cdktn.StringMap(this, "annotations");
  public get annotations() {
    return this._annotations;
  }

  // batch - computed: true, optional: false, required: false
  private _batch = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateBatchOutputReference(this, "batch");
  public get batch() {
    return this._batch;
  }

  // catalog_name - computed: true, optional: false, required: false
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }

  // category - computed: true, optional: false, required: false
  public get category() {
    return this.getStringAttribute('category');
  }

  // deduplication - computed: true, optional: false, required: false
  public get deduplication() {
    return this.getStringAttribute('deduplication');
  }

  // deduplication_time_window - computed: true, optional: false, required: false
  public get deduplicationTimeWindow() {
    return this.getStringAttribute('deduplication_time_window');
  }

  // description - computed: true, optional: false, required: false
  public get description() {
    return this.getStringAttribute('description');
  }

  // fidelity - computed: true, optional: false, required: false
  public get fidelity() {
    return this.getStringAttribute('fidelity');
  }

  // mitre - computed: true, optional: false, required: false
  private _mitre = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateMitreList(this, "mitre", false);
  public get mitre() {
    return this._mitre;
  }

  // objective - computed: true, optional: false, required: false
  public get objective() {
    return this.getStringAttribute('objective');
  }

  // output - computed: true, optional: false, required: false
  private _output = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutputOutputReference(this, "output");
  public get output() {
    return this._output;
  }

  // references - computed: true, optional: false, required: false
  public get references() {
    return this.getListAttribute('references');
  }

  // runbook - computed: true, optional: false, required: false
  public get runbook() {
    return this.getStringAttribute('runbook');
  }

  // schedule - computed: true, optional: false, required: false
  private _schedule = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateScheduleOutputReference(this, "schedule");
  public get schedule() {
    return this._schedule;
  }

  // schema_name - computed: true, optional: false, required: false
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }

  // streaming - computed: true, optional: false, required: false
  private _streaming = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateStreamingOutputReference(this, "streaming");
  public get streaming() {
    return this._streaming;
  }

  // suppress_until_time - computed: true, optional: false, required: false
  public get suppressUntilTime() {
    return this.getStringAttribute('suppress_until_time');
  }

  // table_parameters - computed: true, optional: false, required: false
  private _tableParameters = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTableParametersMap(this, "table_parameters");
  public get tableParameters() {
    return this._tableParameters;
  }

  // timerange - computed: true, optional: false, required: false
  private _timerange = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateTimerangeOutputReference(this, "timerange");
  public get timerange() {
    return this._timerange;
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesContentLibraryRules {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#name DataDatabricksLakewatchContentLibraryRules#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#provider_config DataDatabricksLakewatchContentLibraryRules#provider_config}
  */
  readonly providerConfig?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig;
}

export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRules): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    provider_config: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfigToTerraform(struct!.providerConfig),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesContentLibraryRules): any {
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
    provider_config: {
      value: dataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfigToHclTerraform(struct!.providerConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesContentLibraryRules | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._providerConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.providerConfig = this._providerConfig?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRules | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._name = undefined;
      this._providerConfig.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._name = value.name;
      this._providerConfig.internalValue = value.providerConfig;
    }
  }

  // content_resource_id - computed: true, optional: false, required: false
  public get contentResourceId() {
    return this.getStringAttribute('content_resource_id');
  }

  // display_name - computed: true, optional: false, required: false
  public get displayName() {
    return this.getStringAttribute('display_name');
  }

  // mitre_tactics - computed: true, optional: false, required: false
  public get mitreTactics() {
    return this.getListAttribute('mitre_tactics');
  }

  // mitre_technique_ids - computed: true, optional: false, required: false
  public get mitreTechniqueIds() {
    return this.getListAttribute('mitre_technique_ids');
  }

  // mitre_techniques - computed: true, optional: false, required: false
  public get mitreTechniques() {
    return this.getListAttribute('mitre_techniques');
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

  // parser_ids - computed: true, optional: false, required: false
  public get parserIds() {
    return this.getListAttribute('parser_ids');
  }

  // provider_config - computed: true, optional: true, required: false
  private _providerConfig = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesProviderConfig) {
    this._providerConfig.internalValue = value;
  }
  public resetProviderConfig() {
    this._providerConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigInput() {
    return this._providerConfig.internalValue;
  }

  // release_notes - computed: true, optional: false, required: false
  public get releaseNotes() {
    return this.getStringAttribute('release_notes');
  }

  // resource - computed: true, optional: false, required: false
  public get resource() {
    return this.getStringAttribute('resource');
  }

  // revision - computed: true, optional: false, required: false
  public get revision() {
    return this.getNumberAttribute('revision');
  }

  // rule_type - computed: true, optional: false, required: false
  public get ruleType() {
    return this.getStringAttribute('rule_type');
  }

  // severity - computed: true, optional: false, required: false
  public get severity() {
    return this.getStringAttribute('severity');
  }

  // template - computed: true, optional: false, required: false
  private _template = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesTemplateOutputReference(this, "template");
  public get template() {
    return this._template;
  }
}

export class DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesList extends cdktn.ComplexList {
  public internalValue? : DataDatabricksLakewatchContentLibraryRulesContentLibraryRules[] | cdktn.IResolvable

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
  public get(index: number): DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesOutputReference {
    return new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataDatabricksLakewatchContentLibraryRulesProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#workspace_id DataDatabricksLakewatchContentLibraryRules#workspace_id}
  */
  readonly workspaceId?: string;
}

export function dataDatabricksLakewatchContentLibraryRulesProviderConfigToTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function dataDatabricksLakewatchContentLibraryRulesProviderConfigToHclTerraform(struct?: DataDatabricksLakewatchContentLibraryRulesProviderConfig | cdktn.IResolvable): any {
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

export class DataDatabricksLakewatchContentLibraryRulesProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): DataDatabricksLakewatchContentLibraryRulesProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: DataDatabricksLakewatchContentLibraryRulesProviderConfig | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules databricks_lakewatch_content_library_rules}
*/
export class DataDatabricksLakewatchContentLibraryRules extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_lakewatch_content_library_rules";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRules resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataDatabricksLakewatchContentLibraryRules to import
  * @param importFromId The id of the existing DataDatabricksLakewatchContentLibraryRules that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataDatabricksLakewatchContentLibraryRules to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_lakewatch_content_library_rules", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.148.0/docs/data-sources/lakewatch_content_library_rules databricks_lakewatch_content_library_rules} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataDatabricksLakewatchContentLibraryRulesConfig = {}
  */
  public constructor(scope: Construct, id: string, config: DataDatabricksLakewatchContentLibraryRulesConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'databricks_lakewatch_content_library_rules',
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
    this._pageSize = config.pageSize;
    this._providerConfig.internalValue = config.providerConfig;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // content_library_rules - computed: true, optional: false, required: false
  private _contentLibraryRules = new DataDatabricksLakewatchContentLibraryRulesContentLibraryRulesList(this, "content_library_rules", false);
  public get contentLibraryRules() {
    return this._contentLibraryRules;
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

  // provider_config - computed: false, optional: true, required: false
  private _providerConfig = new DataDatabricksLakewatchContentLibraryRulesProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: DataDatabricksLakewatchContentLibraryRulesProviderConfig) {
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
      page_size: cdktn.numberToTerraform(this._pageSize),
      provider_config: dataDatabricksLakewatchContentLibraryRulesProviderConfigToTerraform(this._providerConfig.internalValue),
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
      provider_config: {
        value: dataDatabricksLakewatchContentLibraryRulesProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "DataDatabricksLakewatchContentLibraryRulesProviderConfig",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

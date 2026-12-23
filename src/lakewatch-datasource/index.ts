/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface LakewatchDatasourceConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#annotations LakewatchDatasource#annotations}
  */
  readonly annotations?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#autoloader LakewatchDatasource#autoloader}
  */
  readonly autoloader?: LakewatchDatasourceAutoloader;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog_name LakewatchDatasource#catalog_name}
  */
  readonly catalogName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#compute_mode LakewatchDatasource#compute_mode}
  */
  readonly computeMode?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#datasource_name LakewatchDatasource#datasource_name}
  */
  readonly datasourceName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#description LakewatchDatasource#description}
  */
  readonly description?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#event_recovery_queue LakewatchDatasource#event_recovery_queue}
  */
  readonly eventRecoveryQueue?: LakewatchDatasourceEventRecoveryQueue;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#existing_table LakewatchDatasource#existing_table}
  */
  readonly existingTable?: LakewatchDatasourceExistingTable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#health_checks LakewatchDatasource#health_checks}
  */
  readonly healthChecks?: LakewatchDatasourceHealthChecks;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#parsers LakewatchDatasource#parsers}
  */
  readonly parsers?: LakewatchDatasourceParsers[] | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#provider_config LakewatchDatasource#provider_config}
  */
  readonly providerConfig?: LakewatchDatasourceProviderConfig;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#run_as_principal LakewatchDatasource#run_as_principal}
  */
  readonly runAsPrincipal?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schedule LakewatchDatasource#schedule}
  */
  readonly schedule: LakewatchDatasourceSchedule;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema_name LakewatchDatasource#schema_name}
  */
  readonly schemaName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#unity_catalog_connection LakewatchDatasource#unity_catalog_connection}
  */
  readonly unityCatalogConnection?: LakewatchDatasourceUnityCatalogConnection;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#warehouse_id LakewatchDatasource#warehouse_id}
  */
  readonly warehouseId?: string;
}
export interface LakewatchDatasourceAutoloaderEffectiveRawTable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog_name LakewatchDatasource#catalog_name}
  */
  readonly catalogName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema_name LakewatchDatasource#schema_name}
  */
  readonly schemaName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#table_name LakewatchDatasource#table_name}
  */
  readonly tableName: string;
}

export function lakewatchDatasourceAutoloaderEffectiveRawTableToTerraform(struct?: LakewatchDatasourceAutoloaderEffectiveRawTable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    catalog_name: cdktn.stringToTerraform(struct!.catalogName),
    schema_name: cdktn.stringToTerraform(struct!.schemaName),
    table_name: cdktn.stringToTerraform(struct!.tableName),
  }
}


export function lakewatchDatasourceAutoloaderEffectiveRawTableToHclTerraform(struct?: LakewatchDatasourceAutoloaderEffectiveRawTable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    catalog_name: {
      value: cdktn.stringToHclTerraform(struct!.catalogName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schema_name: {
      value: cdktn.stringToHclTerraform(struct!.schemaName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_name: {
      value: cdktn.stringToHclTerraform(struct!.tableName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderEffectiveRawTableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEffectiveRawTable | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._catalogName !== undefined) {
      hasAnyValues = true;
      internalValueResult.catalogName = this._catalogName;
    }
    if (this._schemaName !== undefined) {
      hasAnyValues = true;
      internalValueResult.schemaName = this._schemaName;
    }
    if (this._tableName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableName = this._tableName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEffectiveRawTable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._catalogName = undefined;
      this._schemaName = undefined;
      this._tableName = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._catalogName = value.catalogName;
      this._schemaName = value.schemaName;
      this._tableName = value.tableName;
    }
  }

  // catalog_name - computed: true, optional: true, required: false
  private _catalogName?: string; 
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }
  public set catalogName(value: string) {
    this._catalogName = value;
  }
  public resetCatalogName() {
    this._catalogName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogNameInput() {
    return this._catalogName;
  }

  // schema_name - computed: true, optional: true, required: false
  private _schemaName?: string; 
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }
  public set schemaName(value: string) {
    this._schemaName = value;
  }
  public resetSchemaName() {
    this._schemaName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaNameInput() {
    return this._schemaName;
  }

  // table_name - computed: true, optional: false, required: true
  private _tableName?: string; 
  public get tableName() {
    return this.getStringAttribute('table_name');
  }
  public set tableName(value: string) {
    this._tableName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableNameInput() {
    return this._tableName;
  }
}
export interface LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#header_retention LakewatchDatasource#header_retention}
  */
  readonly headerRetention?: boolean | cdktn.IResolvable;
}

export function lakewatchDatasourceAutoloaderEnvelopeCloudWatchLogsToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    header_retention: cdktn.booleanToTerraform(struct!.headerRetention),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCloudWatchLogsToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    header_retention: {
      value: cdktn.booleanToHclTerraform(struct!.headerRetention),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._headerRetention !== undefined) {
      hasAnyValues = true;
      internalValueResult.headerRetention = this._headerRetention;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._headerRetention = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._headerRetention = value.headerRetention;
    }
  }

  // header_retention - computed: false, optional: true, required: false
  private _headerRetention?: boolean | cdktn.IResolvable; 
  public get headerRetention() {
    return this.getBooleanAttribute('header_retention');
  }
  public set headerRetention(value: boolean | cdktn.IResolvable) {
    this._headerRetention = value;
  }
  public resetHeaderRetention() {
    this._headerRetention = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headerRetentionInput() {
    return this._headerRetention;
  }
}
export interface LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#options LakewatchDatasource#options}
  */
  readonly options?: { [key: string]: string };
}

export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsvToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    options: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.options),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsvToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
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

export class LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsvOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._options !== undefined) {
      hasAnyValues = true;
      internalValueResult.options = this._options;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._options = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._options = value.options;
    }
  }

  // options - computed: false, optional: true, required: false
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
export interface LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject {
}

export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObjectToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObjectToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObjectOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
    }
  }
}
export interface LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString {
}

export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonStringToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonStringToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonStringOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
    }
  }
}
export interface LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#options LakewatchDatasource#options}
  */
  readonly options?: { [key: string]: string };
}

export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXmlToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    options: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.options),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXmlToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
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

export class LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXmlOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._options !== undefined) {
      hasAnyValues = true;
      internalValueResult.options = this._options;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._options = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._options = value.options;
    }
  }

  // options - computed: false, optional: true, required: false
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
export interface LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#csv LakewatchDatasource#csv}
  */
  readonly csv?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#json_object LakewatchDatasource#json_object}
  */
  readonly jsonObject?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#json_string LakewatchDatasource#json_string}
  */
  readonly jsonString?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#xml LakewatchDatasource#xml}
  */
  readonly xml?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml;
}

export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    csv: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsvToTerraform(struct!.csv),
    json_object: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObjectToTerraform(struct!.jsonObject),
    json_string: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonStringToTerraform(struct!.jsonString),
    xml: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXmlToTerraform(struct!.xml),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    csv: {
      value: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsvToHclTerraform(struct!.csv),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv",
    },
    json_object: {
      value: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObjectToHclTerraform(struct!.jsonObject),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject",
    },
    json_string: {
      value: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonStringToHclTerraform(struct!.jsonString),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString",
    },
    xml: {
      value: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXmlToHclTerraform(struct!.xml),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._csv?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.csv = this._csv?.internalValue;
    }
    if (this._jsonObject?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonObject = this._jsonObject?.internalValue;
    }
    if (this._jsonString?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonString = this._jsonString?.internalValue;
    }
    if (this._xml?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.xml = this._xml?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._csv.internalValue = undefined;
      this._jsonObject.internalValue = undefined;
      this._jsonString.internalValue = undefined;
      this._xml.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._csv.internalValue = value.csv;
      this._jsonObject.internalValue = value.jsonObject;
      this._jsonString.internalValue = value.jsonString;
      this._xml.internalValue = value.xml;
    }
  }

  // csv - computed: false, optional: true, required: false
  private _csv = new LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsvOutputReference(this, "csv");
  public get csv() {
    return this._csv;
  }
  public putCsv(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatCsv) {
    this._csv.internalValue = value;
  }
  public resetCsv() {
    this._csv.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get csvInput() {
    return this._csv.internalValue;
  }

  // json_object - computed: false, optional: true, required: false
  private _jsonObject = new LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObjectOutputReference(this, "json_object");
  public get jsonObject() {
    return this._jsonObject;
  }
  public putJsonObject(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonObject) {
    this._jsonObject.internalValue = value;
  }
  public resetJsonObject() {
    this._jsonObject.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonObjectInput() {
    return this._jsonObject.internalValue;
  }

  // json_string - computed: false, optional: true, required: false
  private _jsonString = new LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonStringOutputReference(this, "json_string");
  public get jsonString() {
    return this._jsonString;
  }
  public putJsonString(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatJsonString) {
    this._jsonString.internalValue = value;
  }
  public resetJsonString() {
    this._jsonString.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonStringInput() {
    return this._jsonString.internalValue;
  }

  // xml - computed: false, optional: true, required: false
  private _xml = new LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXmlOutputReference(this, "xml");
  public get xml() {
    return this._xml;
  }
  public putXml(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatXml) {
    this._xml.internalValue = value;
  }
  public resetXml() {
    this._xml.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get xmlInput() {
    return this._xml.internalValue;
  }
}
export interface LakewatchDatasourceAutoloaderEnvelopeCribl {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#header_retention LakewatchDatasource#header_retention}
  */
  readonly headerRetention?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#input_format LakewatchDatasource#input_format}
  */
  readonly inputFormat: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat;
}

export function lakewatchDatasourceAutoloaderEnvelopeCriblToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCribl | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    header_retention: cdktn.booleanToTerraform(struct!.headerRetention),
    input_format: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatToTerraform(struct!.inputFormat),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeCriblToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeCribl | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    header_retention: {
      value: cdktn.booleanToHclTerraform(struct!.headerRetention),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    input_format: {
      value: lakewatchDatasourceAutoloaderEnvelopeCriblInputFormatToHclTerraform(struct!.inputFormat),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderEnvelopeCriblOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeCribl | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._headerRetention !== undefined) {
      hasAnyValues = true;
      internalValueResult.headerRetention = this._headerRetention;
    }
    if (this._inputFormat?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.inputFormat = this._inputFormat?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeCribl | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._headerRetention = undefined;
      this._inputFormat.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._headerRetention = value.headerRetention;
      this._inputFormat.internalValue = value.inputFormat;
    }
  }

  // header_retention - computed: false, optional: true, required: false
  private _headerRetention?: boolean | cdktn.IResolvable; 
  public get headerRetention() {
    return this.getBooleanAttribute('header_retention');
  }
  public set headerRetention(value: boolean | cdktn.IResolvable) {
    this._headerRetention = value;
  }
  public resetHeaderRetention() {
    this._headerRetention = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headerRetentionInput() {
    return this._headerRetention;
  }

  // input_format - computed: false, optional: false, required: true
  private _inputFormat = new LakewatchDatasourceAutoloaderEnvelopeCriblInputFormatOutputReference(this, "input_format");
  public get inputFormat() {
    return this._inputFormat;
  }
  public putInputFormat(value: LakewatchDatasourceAutoloaderEnvelopeCriblInputFormat) {
    this._inputFormat.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get inputFormatInput() {
    return this._inputFormat.internalValue;
  }
}
export interface LakewatchDatasourceAutoloaderEnvelopeJsonArray {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#path LakewatchDatasource#path}
  */
  readonly path?: string;
}

export function lakewatchDatasourceAutoloaderEnvelopeJsonArrayToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeJsonArray | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    path: cdktn.stringToTerraform(struct!.path),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeJsonArrayToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelopeJsonArray | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    path: {
      value: cdktn.stringToHclTerraform(struct!.path),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderEnvelopeJsonArrayOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelopeJsonArray | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._path !== undefined) {
      hasAnyValues = true;
      internalValueResult.path = this._path;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelopeJsonArray | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._path = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._path = value.path;
    }
  }

  // path - computed: false, optional: true, required: false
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
}
export interface LakewatchDatasourceAutoloaderEnvelope {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#cloud_watch_logs LakewatchDatasource#cloud_watch_logs}
  */
  readonly cloudWatchLogs?: LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#cribl LakewatchDatasource#cribl}
  */
  readonly cribl?: LakewatchDatasourceAutoloaderEnvelopeCribl;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#json_array LakewatchDatasource#json_array}
  */
  readonly jsonArray?: LakewatchDatasourceAutoloaderEnvelopeJsonArray;
}

export function lakewatchDatasourceAutoloaderEnvelopeToTerraform(struct?: LakewatchDatasourceAutoloaderEnvelope | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cloud_watch_logs: lakewatchDatasourceAutoloaderEnvelopeCloudWatchLogsToTerraform(struct!.cloudWatchLogs),
    cribl: lakewatchDatasourceAutoloaderEnvelopeCriblToTerraform(struct!.cribl),
    json_array: lakewatchDatasourceAutoloaderEnvelopeJsonArrayToTerraform(struct!.jsonArray),
  }
}


export function lakewatchDatasourceAutoloaderEnvelopeToHclTerraform(struct?: LakewatchDatasourceAutoloaderEnvelope | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cloud_watch_logs: {
      value: lakewatchDatasourceAutoloaderEnvelopeCloudWatchLogsToHclTerraform(struct!.cloudWatchLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs",
    },
    cribl: {
      value: lakewatchDatasourceAutoloaderEnvelopeCriblToHclTerraform(struct!.cribl),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeCribl",
    },
    json_array: {
      value: lakewatchDatasourceAutoloaderEnvelopeJsonArrayToHclTerraform(struct!.jsonArray),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelopeJsonArray",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderEnvelopeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderEnvelope | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cloudWatchLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cloudWatchLogs = this._cloudWatchLogs?.internalValue;
    }
    if (this._cribl?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cribl = this._cribl?.internalValue;
    }
    if (this._jsonArray?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.jsonArray = this._jsonArray?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderEnvelope | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cloudWatchLogs.internalValue = undefined;
      this._cribl.internalValue = undefined;
      this._jsonArray.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cloudWatchLogs.internalValue = value.cloudWatchLogs;
      this._cribl.internalValue = value.cribl;
      this._jsonArray.internalValue = value.jsonArray;
    }
  }

  // cloud_watch_logs - computed: false, optional: true, required: false
  private _cloudWatchLogs = new LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogsOutputReference(this, "cloud_watch_logs");
  public get cloudWatchLogs() {
    return this._cloudWatchLogs;
  }
  public putCloudWatchLogs(value: LakewatchDatasourceAutoloaderEnvelopeCloudWatchLogs) {
    this._cloudWatchLogs.internalValue = value;
  }
  public resetCloudWatchLogs() {
    this._cloudWatchLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudWatchLogsInput() {
    return this._cloudWatchLogs.internalValue;
  }

  // cribl - computed: false, optional: true, required: false
  private _cribl = new LakewatchDatasourceAutoloaderEnvelopeCriblOutputReference(this, "cribl");
  public get cribl() {
    return this._cribl;
  }
  public putCribl(value: LakewatchDatasourceAutoloaderEnvelopeCribl) {
    this._cribl.internalValue = value;
  }
  public resetCribl() {
    this._cribl.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get criblInput() {
    return this._cribl.internalValue;
  }

  // json_array - computed: false, optional: true, required: false
  private _jsonArray = new LakewatchDatasourceAutoloaderEnvelopeJsonArrayOutputReference(this, "json_array");
  public get jsonArray() {
    return this._jsonArray;
  }
  public putJsonArray(value: LakewatchDatasourceAutoloaderEnvelopeJsonArray) {
    this._jsonArray.internalValue = value;
  }
  public resetJsonArray() {
    this._jsonArray.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonArrayInput() {
    return this._jsonArray.internalValue;
  }
}
export interface LakewatchDatasourceAutoloaderRawTable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog_name LakewatchDatasource#catalog_name}
  */
  readonly catalogName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema_name LakewatchDatasource#schema_name}
  */
  readonly schemaName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#table_name LakewatchDatasource#table_name}
  */
  readonly tableName: string;
}

export function lakewatchDatasourceAutoloaderRawTableToTerraform(struct?: LakewatchDatasourceAutoloaderRawTable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    catalog_name: cdktn.stringToTerraform(struct!.catalogName),
    schema_name: cdktn.stringToTerraform(struct!.schemaName),
    table_name: cdktn.stringToTerraform(struct!.tableName),
  }
}


export function lakewatchDatasourceAutoloaderRawTableToHclTerraform(struct?: LakewatchDatasourceAutoloaderRawTable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    catalog_name: {
      value: cdktn.stringToHclTerraform(struct!.catalogName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schema_name: {
      value: cdktn.stringToHclTerraform(struct!.schemaName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_name: {
      value: cdktn.stringToHclTerraform(struct!.tableName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderRawTableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloaderRawTable | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._catalogName !== undefined) {
      hasAnyValues = true;
      internalValueResult.catalogName = this._catalogName;
    }
    if (this._schemaName !== undefined) {
      hasAnyValues = true;
      internalValueResult.schemaName = this._schemaName;
    }
    if (this._tableName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableName = this._tableName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloaderRawTable | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._catalogName = undefined;
      this._schemaName = undefined;
      this._tableName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._catalogName = value.catalogName;
      this._schemaName = value.schemaName;
      this._tableName = value.tableName;
    }
  }

  // catalog_name - computed: false, optional: true, required: false
  private _catalogName?: string; 
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }
  public set catalogName(value: string) {
    this._catalogName = value;
  }
  public resetCatalogName() {
    this._catalogName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogNameInput() {
    return this._catalogName;
  }

  // schema_name - computed: false, optional: true, required: false
  private _schemaName?: string; 
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }
  public set schemaName(value: string) {
    this._schemaName = value;
  }
  public resetSchemaName() {
    this._schemaName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaNameInput() {
    return this._schemaName;
  }

  // table_name - computed: false, optional: false, required: true
  private _tableName?: string; 
  public get tableName() {
    return this.getStringAttribute('table_name');
  }
  public set tableName(value: string) {
    this._tableName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableNameInput() {
    return this._tableName;
  }
}
export interface LakewatchDatasourceAutoloader {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#aws_secret_scope LakewatchDatasource#aws_secret_scope}
  */
  readonly awsSecretScope?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#envelope LakewatchDatasource#envelope}
  */
  readonly envelope?: LakewatchDatasourceAutoloaderEnvelope;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#format LakewatchDatasource#format}
  */
  readonly format: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#format_options LakewatchDatasource#format_options}
  */
  readonly formatOptions?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#include_existing_files LakewatchDatasource#include_existing_files}
  */
  readonly includeExistingFiles?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#location LakewatchDatasource#location}
  */
  readonly location: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#override_partition_columns LakewatchDatasource#override_partition_columns}
  */
  readonly overridePartitionColumns?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#queue_url LakewatchDatasource#queue_url}
  */
  readonly queueUrl?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#raw_table LakewatchDatasource#raw_table}
  */
  readonly rawTable: LakewatchDatasourceAutoloaderRawTable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#service_credentials LakewatchDatasource#service_credentials}
  */
  readonly serviceCredentials?: string;
}

export function lakewatchDatasourceAutoloaderToTerraform(struct?: LakewatchDatasourceAutoloader | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    aws_secret_scope: cdktn.stringToTerraform(struct!.awsSecretScope),
    envelope: lakewatchDatasourceAutoloaderEnvelopeToTerraform(struct!.envelope),
    format: cdktn.stringToTerraform(struct!.format),
    format_options: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.formatOptions),
    include_existing_files: cdktn.booleanToTerraform(struct!.includeExistingFiles),
    location: cdktn.stringToTerraform(struct!.location),
    override_partition_columns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.overridePartitionColumns),
    queue_url: cdktn.stringToTerraform(struct!.queueUrl),
    raw_table: lakewatchDatasourceAutoloaderRawTableToTerraform(struct!.rawTable),
    service_credentials: cdktn.stringToTerraform(struct!.serviceCredentials),
  }
}


export function lakewatchDatasourceAutoloaderToHclTerraform(struct?: LakewatchDatasourceAutoloader | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    aws_secret_scope: {
      value: cdktn.stringToHclTerraform(struct!.awsSecretScope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    envelope: {
      value: lakewatchDatasourceAutoloaderEnvelopeToHclTerraform(struct!.envelope),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderEnvelope",
    },
    format: {
      value: cdktn.stringToHclTerraform(struct!.format),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    format_options: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.formatOptions),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    include_existing_files: {
      value: cdktn.booleanToHclTerraform(struct!.includeExistingFiles),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    location: {
      value: cdktn.stringToHclTerraform(struct!.location),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    override_partition_columns: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.overridePartitionColumns),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    queue_url: {
      value: cdktn.stringToHclTerraform(struct!.queueUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    raw_table: {
      value: lakewatchDatasourceAutoloaderRawTableToHclTerraform(struct!.rawTable),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceAutoloaderRawTable",
    },
    service_credentials: {
      value: cdktn.stringToHclTerraform(struct!.serviceCredentials),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceAutoloaderOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceAutoloader | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._awsSecretScope !== undefined) {
      hasAnyValues = true;
      internalValueResult.awsSecretScope = this._awsSecretScope;
    }
    if (this._envelope?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.envelope = this._envelope?.internalValue;
    }
    if (this._format !== undefined) {
      hasAnyValues = true;
      internalValueResult.format = this._format;
    }
    if (this._formatOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.formatOptions = this._formatOptions;
    }
    if (this._includeExistingFiles !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeExistingFiles = this._includeExistingFiles;
    }
    if (this._location !== undefined) {
      hasAnyValues = true;
      internalValueResult.location = this._location;
    }
    if (this._overridePartitionColumns !== undefined) {
      hasAnyValues = true;
      internalValueResult.overridePartitionColumns = this._overridePartitionColumns;
    }
    if (this._queueUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.queueUrl = this._queueUrl;
    }
    if (this._rawTable?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.rawTable = this._rawTable?.internalValue;
    }
    if (this._serviceCredentials !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceCredentials = this._serviceCredentials;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceAutoloader | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._awsSecretScope = undefined;
      this._envelope.internalValue = undefined;
      this._format = undefined;
      this._formatOptions = undefined;
      this._includeExistingFiles = undefined;
      this._location = undefined;
      this._overridePartitionColumns = undefined;
      this._queueUrl = undefined;
      this._rawTable.internalValue = undefined;
      this._serviceCredentials = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._awsSecretScope = value.awsSecretScope;
      this._envelope.internalValue = value.envelope;
      this._format = value.format;
      this._formatOptions = value.formatOptions;
      this._includeExistingFiles = value.includeExistingFiles;
      this._location = value.location;
      this._overridePartitionColumns = value.overridePartitionColumns;
      this._queueUrl = value.queueUrl;
      this._rawTable.internalValue = value.rawTable;
      this._serviceCredentials = value.serviceCredentials;
    }
  }

  // aws_secret_scope - computed: false, optional: true, required: false
  private _awsSecretScope?: string; 
  public get awsSecretScope() {
    return this.getStringAttribute('aws_secret_scope');
  }
  public set awsSecretScope(value: string) {
    this._awsSecretScope = value;
  }
  public resetAwsSecretScope() {
    this._awsSecretScope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsSecretScopeInput() {
    return this._awsSecretScope;
  }

  // effective_include_existing_files - computed: true, optional: false, required: false
  public get effectiveIncludeExistingFiles() {
    return this.getBooleanAttribute('effective_include_existing_files');
  }

  // effective_raw_table - computed: true, optional: false, required: false
  private _effectiveRawTable = new LakewatchDatasourceAutoloaderEffectiveRawTableOutputReference(this, "effective_raw_table");
  public get effectiveRawTable() {
    return this._effectiveRawTable;
  }

  // envelope - computed: false, optional: true, required: false
  private _envelope = new LakewatchDatasourceAutoloaderEnvelopeOutputReference(this, "envelope");
  public get envelope() {
    return this._envelope;
  }
  public putEnvelope(value: LakewatchDatasourceAutoloaderEnvelope) {
    this._envelope.internalValue = value;
  }
  public resetEnvelope() {
    this._envelope.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get envelopeInput() {
    return this._envelope.internalValue;
  }

  // format - computed: false, optional: false, required: true
  private _format?: string; 
  public get format() {
    return this.getStringAttribute('format');
  }
  public set format(value: string) {
    this._format = value;
  }
  // Temporarily expose input value. Use with caution.
  public get formatInput() {
    return this._format;
  }

  // format_options - computed: false, optional: true, required: false
  private _formatOptions?: { [key: string]: string }; 
  public get formatOptions() {
    return this.getStringMapAttribute('format_options');
  }
  public set formatOptions(value: { [key: string]: string }) {
    this._formatOptions = value;
  }
  public resetFormatOptions() {
    this._formatOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formatOptionsInput() {
    return this._formatOptions;
  }

  // include_existing_files - computed: false, optional: true, required: false
  private _includeExistingFiles?: boolean | cdktn.IResolvable; 
  public get includeExistingFiles() {
    return this.getBooleanAttribute('include_existing_files');
  }
  public set includeExistingFiles(value: boolean | cdktn.IResolvable) {
    this._includeExistingFiles = value;
  }
  public resetIncludeExistingFiles() {
    this._includeExistingFiles = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeExistingFilesInput() {
    return this._includeExistingFiles;
  }

  // location - computed: false, optional: false, required: true
  private _location?: string; 
  public get location() {
    return this.getStringAttribute('location');
  }
  public set location(value: string) {
    this._location = value;
  }
  // Temporarily expose input value. Use with caution.
  public get locationInput() {
    return this._location;
  }

  // override_partition_columns - computed: false, optional: true, required: false
  private _overridePartitionColumns?: string[]; 
  public get overridePartitionColumns() {
    return this.getListAttribute('override_partition_columns');
  }
  public set overridePartitionColumns(value: string[]) {
    this._overridePartitionColumns = value;
  }
  public resetOverridePartitionColumns() {
    this._overridePartitionColumns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get overridePartitionColumnsInput() {
    return this._overridePartitionColumns;
  }

  // queue_url - computed: false, optional: true, required: false
  private _queueUrl?: string; 
  public get queueUrl() {
    return this.getStringAttribute('queue_url');
  }
  public set queueUrl(value: string) {
    this._queueUrl = value;
  }
  public resetQueueUrl() {
    this._queueUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queueUrlInput() {
    return this._queueUrl;
  }

  // raw_table - computed: false, optional: false, required: true
  private _rawTable = new LakewatchDatasourceAutoloaderRawTableOutputReference(this, "raw_table");
  public get rawTable() {
    return this._rawTable;
  }
  public putRawTable(value: LakewatchDatasourceAutoloaderRawTable) {
    this._rawTable.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get rawTableInput() {
    return this._rawTable.internalValue;
  }

  // service_credentials - computed: false, optional: true, required: false
  private _serviceCredentials?: string; 
  public get serviceCredentials() {
    return this.getStringAttribute('service_credentials');
  }
  public set serviceCredentials(value: string) {
    this._serviceCredentials = value;
  }
  public resetServiceCredentials() {
    this._serviceCredentials = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceCredentialsInput() {
    return this._serviceCredentials;
  }
}
export interface LakewatchDatasourceCreatedBy {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#display_name LakewatchDatasource#display_name}
  */
  readonly displayName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#email LakewatchDatasource#email}
  */
  readonly email?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#id LakewatchDatasource#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#principal_type LakewatchDatasource#principal_type}
  */
  readonly principalType?: string;
}

export function lakewatchDatasourceCreatedByToTerraform(struct?: LakewatchDatasourceCreatedBy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name: cdktn.stringToTerraform(struct!.displayName),
    email: cdktn.stringToTerraform(struct!.email),
    id: cdktn.stringToTerraform(struct!.id),
    principal_type: cdktn.stringToTerraform(struct!.principalType),
  }
}


export function lakewatchDatasourceCreatedByToHclTerraform(struct?: LakewatchDatasourceCreatedBy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    display_name: {
      value: cdktn.stringToHclTerraform(struct!.displayName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    email: {
      value: cdktn.stringToHclTerraform(struct!.email),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    principal_type: {
      value: cdktn.stringToHclTerraform(struct!.principalType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceCreatedByOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceCreatedBy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayName !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayName = this._displayName;
    }
    if (this._email !== undefined) {
      hasAnyValues = true;
      internalValueResult.email = this._email;
    }
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._principalType !== undefined) {
      hasAnyValues = true;
      internalValueResult.principalType = this._principalType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceCreatedBy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._displayName = undefined;
      this._email = undefined;
      this._id = undefined;
      this._principalType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._displayName = value.displayName;
      this._email = value.email;
      this._id = value.id;
      this._principalType = value.principalType;
    }
  }

  // display_name - computed: true, optional: true, required: false
  private _displayName?: string; 
  public get displayName() {
    return this.getStringAttribute('display_name');
  }
  public set displayName(value: string) {
    this._displayName = value;
  }
  public resetDisplayName() {
    this._displayName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNameInput() {
    return this._displayName;
  }

  // email - computed: true, optional: true, required: false
  private _email?: string; 
  public get email() {
    return this.getStringAttribute('email');
  }
  public set email(value: string) {
    this._email = value;
  }
  public resetEmail() {
    this._email = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get emailInput() {
    return this._email;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // principal_type - computed: true, optional: true, required: false
  private _principalType?: string; 
  public get principalType() {
    return this.getStringAttribute('principal_type');
  }
  public set principalType(value: string) {
    this._principalType = value;
  }
  public resetPrincipalType() {
    this._principalType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get principalTypeInput() {
    return this._principalType;
  }
}
export interface LakewatchDatasourceEffectiveEventRecoveryQueueTable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog_name LakewatchDatasource#catalog_name}
  */
  readonly catalogName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema_name LakewatchDatasource#schema_name}
  */
  readonly schemaName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#table_name LakewatchDatasource#table_name}
  */
  readonly tableName: string;
}

export function lakewatchDatasourceEffectiveEventRecoveryQueueTableToTerraform(struct?: LakewatchDatasourceEffectiveEventRecoveryQueueTable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    catalog_name: cdktn.stringToTerraform(struct!.catalogName),
    schema_name: cdktn.stringToTerraform(struct!.schemaName),
    table_name: cdktn.stringToTerraform(struct!.tableName),
  }
}


export function lakewatchDatasourceEffectiveEventRecoveryQueueTableToHclTerraform(struct?: LakewatchDatasourceEffectiveEventRecoveryQueueTable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    catalog_name: {
      value: cdktn.stringToHclTerraform(struct!.catalogName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schema_name: {
      value: cdktn.stringToHclTerraform(struct!.schemaName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_name: {
      value: cdktn.stringToHclTerraform(struct!.tableName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceEffectiveEventRecoveryQueueTableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceEffectiveEventRecoveryQueueTable | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._catalogName !== undefined) {
      hasAnyValues = true;
      internalValueResult.catalogName = this._catalogName;
    }
    if (this._schemaName !== undefined) {
      hasAnyValues = true;
      internalValueResult.schemaName = this._schemaName;
    }
    if (this._tableName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableName = this._tableName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceEffectiveEventRecoveryQueueTable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._catalogName = undefined;
      this._schemaName = undefined;
      this._tableName = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._catalogName = value.catalogName;
      this._schemaName = value.schemaName;
      this._tableName = value.tableName;
    }
  }

  // catalog_name - computed: true, optional: true, required: false
  private _catalogName?: string; 
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }
  public set catalogName(value: string) {
    this._catalogName = value;
  }
  public resetCatalogName() {
    this._catalogName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogNameInput() {
    return this._catalogName;
  }

  // schema_name - computed: true, optional: true, required: false
  private _schemaName?: string; 
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }
  public set schemaName(value: string) {
    this._schemaName = value;
  }
  public resetSchemaName() {
    this._schemaName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaNameInput() {
    return this._schemaName;
  }

  // table_name - computed: true, optional: false, required: true
  private _tableName?: string; 
  public get tableName() {
    return this.getStringAttribute('table_name');
  }
  public set tableName(value: string) {
    this._tableName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableNameInput() {
    return this._tableName;
  }
}
export interface LakewatchDatasourceEffectiveEventRecoveryQueue {
}

export function lakewatchDatasourceEffectiveEventRecoveryQueueToTerraform(struct?: LakewatchDatasourceEffectiveEventRecoveryQueue): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceEffectiveEventRecoveryQueueToHclTerraform(struct?: LakewatchDatasourceEffectiveEventRecoveryQueue): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceEffectiveEventRecoveryQueueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceEffectiveEventRecoveryQueue | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceEffectiveEventRecoveryQueue | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // enabled - computed: true, optional: false, required: false
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }

  // table - computed: true, optional: false, required: false
  private _table = new LakewatchDatasourceEffectiveEventRecoveryQueueTableOutputReference(this, "table");
  public get table() {
    return this._table;
  }
}
export interface LakewatchDatasourceEffectiveHealthChecksNoDataCheck {
}

export function lakewatchDatasourceEffectiveHealthChecksNoDataCheckToTerraform(struct?: LakewatchDatasourceEffectiveHealthChecksNoDataCheck): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceEffectiveHealthChecksNoDataCheckToHclTerraform(struct?: LakewatchDatasourceEffectiveHealthChecksNoDataCheck): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceEffectiveHealthChecksNoDataCheckOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceEffectiveHealthChecksNoDataCheck | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceEffectiveHealthChecksNoDataCheck | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // enabled - computed: true, optional: false, required: false
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }

  // threshold - computed: true, optional: false, required: false
  public get threshold() {
    return this.getStringAttribute('threshold');
  }
}
export interface LakewatchDatasourceEffectiveHealthChecks {
}

export function lakewatchDatasourceEffectiveHealthChecksToTerraform(struct?: LakewatchDatasourceEffectiveHealthChecks): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceEffectiveHealthChecksToHclTerraform(struct?: LakewatchDatasourceEffectiveHealthChecks): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceEffectiveHealthChecksOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceEffectiveHealthChecks | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceEffectiveHealthChecks | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // no_data_check - computed: true, optional: false, required: false
  private _noDataCheck = new LakewatchDatasourceEffectiveHealthChecksNoDataCheckOutputReference(this, "no_data_check");
  public get noDataCheck() {
    return this._noDataCheck;
  }
}
export interface LakewatchDatasourceEventRecoveryQueue {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#enabled LakewatchDatasource#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function lakewatchDatasourceEventRecoveryQueueToTerraform(struct?: LakewatchDatasourceEventRecoveryQueue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function lakewatchDatasourceEventRecoveryQueueToHclTerraform(struct?: LakewatchDatasourceEventRecoveryQueue | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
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

export class LakewatchDatasourceEventRecoveryQueueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceEventRecoveryQueue | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceEventRecoveryQueue | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
  }

  // enabled - computed: false, optional: true, required: false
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
export interface LakewatchDatasourceExistingTable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog LakewatchDatasource#catalog}
  */
  readonly catalog?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#include_existing_rows LakewatchDatasource#include_existing_rows}
  */
  readonly includeExistingRows?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#name LakewatchDatasource#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema LakewatchDatasource#schema}
  */
  readonly schema?: string;
}

export function lakewatchDatasourceExistingTableToTerraform(struct?: LakewatchDatasourceExistingTable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    catalog: cdktn.stringToTerraform(struct!.catalog),
    include_existing_rows: cdktn.booleanToTerraform(struct!.includeExistingRows),
    name: cdktn.stringToTerraform(struct!.name),
    schema: cdktn.stringToTerraform(struct!.schema),
  }
}


export function lakewatchDatasourceExistingTableToHclTerraform(struct?: LakewatchDatasourceExistingTable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    catalog: {
      value: cdktn.stringToHclTerraform(struct!.catalog),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    include_existing_rows: {
      value: cdktn.booleanToHclTerraform(struct!.includeExistingRows),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schema: {
      value: cdktn.stringToHclTerraform(struct!.schema),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceExistingTableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceExistingTable | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._catalog !== undefined) {
      hasAnyValues = true;
      internalValueResult.catalog = this._catalog;
    }
    if (this._includeExistingRows !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeExistingRows = this._includeExistingRows;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._schema !== undefined) {
      hasAnyValues = true;
      internalValueResult.schema = this._schema;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceExistingTable | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._catalog = undefined;
      this._includeExistingRows = undefined;
      this._name = undefined;
      this._schema = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._catalog = value.catalog;
      this._includeExistingRows = value.includeExistingRows;
      this._name = value.name;
      this._schema = value.schema;
    }
  }

  // catalog - computed: false, optional: true, required: false
  private _catalog?: string; 
  public get catalog() {
    return this.getStringAttribute('catalog');
  }
  public set catalog(value: string) {
    this._catalog = value;
  }
  public resetCatalog() {
    this._catalog = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogInput() {
    return this._catalog;
  }

  // effective_catalog - computed: true, optional: false, required: false
  public get effectiveCatalog() {
    return this.getStringAttribute('effective_catalog');
  }

  // effective_name - computed: true, optional: false, required: false
  public get effectiveName() {
    return this.getStringAttribute('effective_name');
  }

  // effective_schema - computed: true, optional: false, required: false
  public get effectiveSchema() {
    return this.getStringAttribute('effective_schema');
  }

  // include_existing_rows - computed: false, optional: true, required: false
  private _includeExistingRows?: boolean | cdktn.IResolvable; 
  public get includeExistingRows() {
    return this.getBooleanAttribute('include_existing_rows');
  }
  public set includeExistingRows(value: boolean | cdktn.IResolvable) {
    this._includeExistingRows = value;
  }
  public resetIncludeExistingRows() {
    this._includeExistingRows = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeExistingRowsInput() {
    return this._includeExistingRows;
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

  // schema - computed: false, optional: true, required: false
  private _schema?: string; 
  public get schema() {
    return this.getStringAttribute('schema');
  }
  public set schema(value: string) {
    this._schema = value;
  }
  public resetSchema() {
    this._schema = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaInput() {
    return this._schema;
  }
}
export interface LakewatchDatasourceHealthChecksNoDataCheck {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#enabled LakewatchDatasource#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#threshold LakewatchDatasource#threshold}
  */
  readonly threshold?: string;
}

export function lakewatchDatasourceHealthChecksNoDataCheckToTerraform(struct?: LakewatchDatasourceHealthChecksNoDataCheck | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    threshold: cdktn.stringToTerraform(struct!.threshold),
  }
}


export function lakewatchDatasourceHealthChecksNoDataCheckToHclTerraform(struct?: LakewatchDatasourceHealthChecksNoDataCheck | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    threshold: {
      value: cdktn.stringToHclTerraform(struct!.threshold),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceHealthChecksNoDataCheckOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceHealthChecksNoDataCheck | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._threshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.threshold = this._threshold;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceHealthChecksNoDataCheck | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
      this._threshold = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
      this._threshold = value.threshold;
    }
  }

  // enabled - computed: false, optional: true, required: false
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

  // threshold - computed: false, optional: true, required: false
  private _threshold?: string; 
  public get threshold() {
    return this.getStringAttribute('threshold');
  }
  public set threshold(value: string) {
    this._threshold = value;
  }
  public resetThreshold() {
    this._threshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdInput() {
    return this._threshold;
  }
}
export interface LakewatchDatasourceHealthChecks {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#no_data_check LakewatchDatasource#no_data_check}
  */
  readonly noDataCheck?: LakewatchDatasourceHealthChecksNoDataCheck;
}

export function lakewatchDatasourceHealthChecksToTerraform(struct?: LakewatchDatasourceHealthChecks | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    no_data_check: lakewatchDatasourceHealthChecksNoDataCheckToTerraform(struct!.noDataCheck),
  }
}


export function lakewatchDatasourceHealthChecksToHclTerraform(struct?: LakewatchDatasourceHealthChecks | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    no_data_check: {
      value: lakewatchDatasourceHealthChecksNoDataCheckToHclTerraform(struct!.noDataCheck),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceHealthChecksNoDataCheck",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceHealthChecksOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceHealthChecks | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._noDataCheck?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.noDataCheck = this._noDataCheck?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceHealthChecks | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._noDataCheck.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._noDataCheck.internalValue = value.noDataCheck;
    }
  }

  // no_data_check - computed: false, optional: true, required: false
  private _noDataCheck = new LakewatchDatasourceHealthChecksNoDataCheckOutputReference(this, "no_data_check");
  public get noDataCheck() {
    return this._noDataCheck;
  }
  public putNoDataCheck(value: LakewatchDatasourceHealthChecksNoDataCheck) {
    this._noDataCheck.internalValue = value;
  }
  public resetNoDataCheck() {
    this._noDataCheck.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get noDataCheckInput() {
    return this._noDataCheck.internalValue;
  }
}
export interface LakewatchDatasourceOwner {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#display_name LakewatchDatasource#display_name}
  */
  readonly displayName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#email LakewatchDatasource#email}
  */
  readonly email?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#id LakewatchDatasource#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#principal_type LakewatchDatasource#principal_type}
  */
  readonly principalType?: string;
}

export function lakewatchDatasourceOwnerToTerraform(struct?: LakewatchDatasourceOwner): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name: cdktn.stringToTerraform(struct!.displayName),
    email: cdktn.stringToTerraform(struct!.email),
    id: cdktn.stringToTerraform(struct!.id),
    principal_type: cdktn.stringToTerraform(struct!.principalType),
  }
}


export function lakewatchDatasourceOwnerToHclTerraform(struct?: LakewatchDatasourceOwner): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    display_name: {
      value: cdktn.stringToHclTerraform(struct!.displayName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    email: {
      value: cdktn.stringToHclTerraform(struct!.email),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    principal_type: {
      value: cdktn.stringToHclTerraform(struct!.principalType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceOwnerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceOwner | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayName !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayName = this._displayName;
    }
    if (this._email !== undefined) {
      hasAnyValues = true;
      internalValueResult.email = this._email;
    }
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._principalType !== undefined) {
      hasAnyValues = true;
      internalValueResult.principalType = this._principalType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceOwner | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._displayName = undefined;
      this._email = undefined;
      this._id = undefined;
      this._principalType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._displayName = value.displayName;
      this._email = value.email;
      this._id = value.id;
      this._principalType = value.principalType;
    }
  }

  // display_name - computed: true, optional: true, required: false
  private _displayName?: string; 
  public get displayName() {
    return this.getStringAttribute('display_name');
  }
  public set displayName(value: string) {
    this._displayName = value;
  }
  public resetDisplayName() {
    this._displayName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNameInput() {
    return this._displayName;
  }

  // email - computed: true, optional: true, required: false
  private _email?: string; 
  public get email() {
    return this.getStringAttribute('email');
  }
  public set email(value: string) {
    this._email = value;
  }
  public resetEmail() {
    this._email = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get emailInput() {
    return this._email;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // principal_type - computed: true, optional: true, required: false
  private _principalType?: string; 
  public get principalType() {
    return this.getStringAttribute('principal_type');
  }
  public set principalType(value: string) {
    this._principalType = value;
  }
  public resetPrincipalType() {
    this._principalType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get principalTypeInput() {
    return this._principalType;
  }
}
export interface LakewatchDatasourceParsersEffectiveTargetTable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog_name LakewatchDatasource#catalog_name}
  */
  readonly catalogName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema_name LakewatchDatasource#schema_name}
  */
  readonly schemaName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#table_name LakewatchDatasource#table_name}
  */
  readonly tableName: string;
}

export function lakewatchDatasourceParsersEffectiveTargetTableToTerraform(struct?: LakewatchDatasourceParsersEffectiveTargetTable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    catalog_name: cdktn.stringToTerraform(struct!.catalogName),
    schema_name: cdktn.stringToTerraform(struct!.schemaName),
    table_name: cdktn.stringToTerraform(struct!.tableName),
  }
}


export function lakewatchDatasourceParsersEffectiveTargetTableToHclTerraform(struct?: LakewatchDatasourceParsersEffectiveTargetTable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    catalog_name: {
      value: cdktn.stringToHclTerraform(struct!.catalogName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schema_name: {
      value: cdktn.stringToHclTerraform(struct!.schemaName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_name: {
      value: cdktn.stringToHclTerraform(struct!.tableName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceParsersEffectiveTargetTableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceParsersEffectiveTargetTable | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._catalogName !== undefined) {
      hasAnyValues = true;
      internalValueResult.catalogName = this._catalogName;
    }
    if (this._schemaName !== undefined) {
      hasAnyValues = true;
      internalValueResult.schemaName = this._schemaName;
    }
    if (this._tableName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableName = this._tableName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceParsersEffectiveTargetTable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._catalogName = undefined;
      this._schemaName = undefined;
      this._tableName = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._catalogName = value.catalogName;
      this._schemaName = value.schemaName;
      this._tableName = value.tableName;
    }
  }

  // catalog_name - computed: true, optional: true, required: false
  private _catalogName?: string; 
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }
  public set catalogName(value: string) {
    this._catalogName = value;
  }
  public resetCatalogName() {
    this._catalogName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogNameInput() {
    return this._catalogName;
  }

  // schema_name - computed: true, optional: true, required: false
  private _schemaName?: string; 
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }
  public set schemaName(value: string) {
    this._schemaName = value;
  }
  public resetSchemaName() {
    this._schemaName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaNameInput() {
    return this._schemaName;
  }

  // table_name - computed: true, optional: false, required: true
  private _tableName?: string; 
  public get tableName() {
    return this.getStringAttribute('table_name');
  }
  public set tableName(value: string) {
    this._tableName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableNameInput() {
    return this._tableName;
  }
}
export interface LakewatchDatasourceParsersTargetTable {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#catalog_name LakewatchDatasource#catalog_name}
  */
  readonly catalogName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#schema_name LakewatchDatasource#schema_name}
  */
  readonly schemaName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#table_name LakewatchDatasource#table_name}
  */
  readonly tableName: string;
}

export function lakewatchDatasourceParsersTargetTableToTerraform(struct?: LakewatchDatasourceParsersTargetTable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    catalog_name: cdktn.stringToTerraform(struct!.catalogName),
    schema_name: cdktn.stringToTerraform(struct!.schemaName),
    table_name: cdktn.stringToTerraform(struct!.tableName),
  }
}


export function lakewatchDatasourceParsersTargetTableToHclTerraform(struct?: LakewatchDatasourceParsersTargetTable | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    catalog_name: {
      value: cdktn.stringToHclTerraform(struct!.catalogName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schema_name: {
      value: cdktn.stringToHclTerraform(struct!.schemaName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_name: {
      value: cdktn.stringToHclTerraform(struct!.tableName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceParsersTargetTableOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceParsersTargetTable | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._catalogName !== undefined) {
      hasAnyValues = true;
      internalValueResult.catalogName = this._catalogName;
    }
    if (this._schemaName !== undefined) {
      hasAnyValues = true;
      internalValueResult.schemaName = this._schemaName;
    }
    if (this._tableName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableName = this._tableName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceParsersTargetTable | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._catalogName = undefined;
      this._schemaName = undefined;
      this._tableName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._catalogName = value.catalogName;
      this._schemaName = value.schemaName;
      this._tableName = value.tableName;
    }
  }

  // catalog_name - computed: false, optional: true, required: false
  private _catalogName?: string; 
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }
  public set catalogName(value: string) {
    this._catalogName = value;
  }
  public resetCatalogName() {
    this._catalogName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogNameInput() {
    return this._catalogName;
  }

  // schema_name - computed: false, optional: true, required: false
  private _schemaName?: string; 
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }
  public set schemaName(value: string) {
    this._schemaName = value;
  }
  public resetSchemaName() {
    this._schemaName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaNameInput() {
    return this._schemaName;
  }

  // table_name - computed: false, optional: false, required: true
  private _tableName?: string; 
  public get tableName() {
    return this.getStringAttribute('table_name');
  }
  public set tableName(value: string) {
    this._tableName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableNameInput() {
    return this._tableName;
  }
}
export interface LakewatchDatasourceParsers {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#id LakewatchDatasource#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#target_table LakewatchDatasource#target_table}
  */
  readonly targetTable?: LakewatchDatasourceParsersTargetTable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#version LakewatchDatasource#version}
  */
  readonly version: string;
}

export function lakewatchDatasourceParsersToTerraform(struct?: LakewatchDatasourceParsers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.stringToTerraform(struct!.id),
    target_table: lakewatchDatasourceParsersTargetTableToTerraform(struct!.targetTable),
    version: cdktn.stringToTerraform(struct!.version),
  }
}


export function lakewatchDatasourceParsersToHclTerraform(struct?: LakewatchDatasourceParsers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target_table: {
      value: lakewatchDatasourceParsersTargetTableToHclTerraform(struct!.targetTable),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceParsersTargetTable",
    },
    version: {
      value: cdktn.stringToHclTerraform(struct!.version),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceParsersOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): LakewatchDatasourceParsers | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._targetTable?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetTable = this._targetTable?.internalValue;
    }
    if (this._version !== undefined) {
      hasAnyValues = true;
      internalValueResult.version = this._version;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceParsers | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
      this._targetTable.internalValue = undefined;
      this._version = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
      this._targetTable.internalValue = value.targetTable;
      this._version = value.version;
    }
  }

  // effective_target_table - computed: true, optional: false, required: false
  private _effectiveTargetTable = new LakewatchDatasourceParsersEffectiveTargetTableOutputReference(this, "effective_target_table");
  public get effectiveTargetTable() {
    return this._effectiveTargetTable;
  }

  // id - computed: false, optional: false, required: true
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // target_table - computed: false, optional: true, required: false
  private _targetTable = new LakewatchDatasourceParsersTargetTableOutputReference(this, "target_table");
  public get targetTable() {
    return this._targetTable;
  }
  public putTargetTable(value: LakewatchDatasourceParsersTargetTable) {
    this._targetTable.internalValue = value;
  }
  public resetTargetTable() {
    this._targetTable.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetTableInput() {
    return this._targetTable.internalValue;
  }

  // version - computed: false, optional: false, required: true
  private _version?: string; 
  public get version() {
    return this.getStringAttribute('version');
  }
  public set version(value: string) {
    this._version = value;
  }
  // Temporarily expose input value. Use with caution.
  public get versionInput() {
    return this._version;
  }
}

export class LakewatchDatasourceParsersList extends cdktn.ComplexList {
  public internalValue? : LakewatchDatasourceParsers[] | cdktn.IResolvable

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
  public get(index: number): LakewatchDatasourceParsersOutputReference {
    return new LakewatchDatasourceParsersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface LakewatchDatasourceProviderConfig {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#workspace_id LakewatchDatasource#workspace_id}
  */
  readonly workspaceId?: string;
}

export function lakewatchDatasourceProviderConfigToTerraform(struct?: LakewatchDatasourceProviderConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workspace_id: cdktn.stringToTerraform(struct!.workspaceId),
  }
}


export function lakewatchDatasourceProviderConfigToHclTerraform(struct?: LakewatchDatasourceProviderConfig | cdktn.IResolvable): any {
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

export class LakewatchDatasourceProviderConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceProviderConfig | cdktn.IResolvable | undefined {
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

  public set internalValue(value: LakewatchDatasourceProviderConfig | cdktn.IResolvable | undefined) {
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
export interface LakewatchDatasourceScheduleFileArrival {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#min_time_between_triggers LakewatchDatasource#min_time_between_triggers}
  */
  readonly minTimeBetweenTriggers: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#wait_after_last_change LakewatchDatasource#wait_after_last_change}
  */
  readonly waitAfterLastChange?: string;
}

export function lakewatchDatasourceScheduleFileArrivalToTerraform(struct?: LakewatchDatasourceScheduleFileArrival | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    min_time_between_triggers: cdktn.stringToTerraform(struct!.minTimeBetweenTriggers),
    wait_after_last_change: cdktn.stringToTerraform(struct!.waitAfterLastChange),
  }
}


export function lakewatchDatasourceScheduleFileArrivalToHclTerraform(struct?: LakewatchDatasourceScheduleFileArrival | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    min_time_between_triggers: {
      value: cdktn.stringToHclTerraform(struct!.minTimeBetweenTriggers),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    wait_after_last_change: {
      value: cdktn.stringToHclTerraform(struct!.waitAfterLastChange),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceScheduleFileArrivalOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceScheduleFileArrival | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._minTimeBetweenTriggers !== undefined) {
      hasAnyValues = true;
      internalValueResult.minTimeBetweenTriggers = this._minTimeBetweenTriggers;
    }
    if (this._waitAfterLastChange !== undefined) {
      hasAnyValues = true;
      internalValueResult.waitAfterLastChange = this._waitAfterLastChange;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceScheduleFileArrival | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._minTimeBetweenTriggers = undefined;
      this._waitAfterLastChange = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._minTimeBetweenTriggers = value.minTimeBetweenTriggers;
      this._waitAfterLastChange = value.waitAfterLastChange;
    }
  }

  // min_time_between_triggers - computed: false, optional: false, required: true
  private _minTimeBetweenTriggers?: string; 
  public get minTimeBetweenTriggers() {
    return this.getStringAttribute('min_time_between_triggers');
  }
  public set minTimeBetweenTriggers(value: string) {
    this._minTimeBetweenTriggers = value;
  }
  // Temporarily expose input value. Use with caution.
  public get minTimeBetweenTriggersInput() {
    return this._minTimeBetweenTriggers;
  }

  // wait_after_last_change - computed: false, optional: true, required: false
  private _waitAfterLastChange?: string; 
  public get waitAfterLastChange() {
    return this.getStringAttribute('wait_after_last_change');
  }
  public set waitAfterLastChange(value: string) {
    this._waitAfterLastChange = value;
  }
  public resetWaitAfterLastChange() {
    this._waitAfterLastChange = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get waitAfterLastChangeInput() {
    return this._waitAfterLastChange;
  }
}
export interface LakewatchDatasourceSchedule {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#at_least_every LakewatchDatasource#at_least_every}
  */
  readonly atLeastEvery?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#compute_group LakewatchDatasource#compute_group}
  */
  readonly computeGroup?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#continuous LakewatchDatasource#continuous}
  */
  readonly continuous?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#cron_expression LakewatchDatasource#cron_expression}
  */
  readonly cronExpression?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#enabled LakewatchDatasource#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#file_arrival LakewatchDatasource#file_arrival}
  */
  readonly fileArrival?: LakewatchDatasourceScheduleFileArrival;
}

export function lakewatchDatasourceScheduleToTerraform(struct?: LakewatchDatasourceSchedule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    at_least_every: cdktn.stringToTerraform(struct!.atLeastEvery),
    compute_group: cdktn.stringToTerraform(struct!.computeGroup),
    continuous: cdktn.booleanToTerraform(struct!.continuous),
    cron_expression: cdktn.stringToTerraform(struct!.cronExpression),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    file_arrival: lakewatchDatasourceScheduleFileArrivalToTerraform(struct!.fileArrival),
  }
}


export function lakewatchDatasourceScheduleToHclTerraform(struct?: LakewatchDatasourceSchedule | cdktn.IResolvable): any {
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
    compute_group: {
      value: cdktn.stringToHclTerraform(struct!.computeGroup),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    continuous: {
      value: cdktn.booleanToHclTerraform(struct!.continuous),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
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
    file_arrival: {
      value: lakewatchDatasourceScheduleFileArrivalToHclTerraform(struct!.fileArrival),
      isBlock: true,
      type: "struct",
      storageClassType: "LakewatchDatasourceScheduleFileArrival",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceScheduleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceSchedule | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._atLeastEvery !== undefined) {
      hasAnyValues = true;
      internalValueResult.atLeastEvery = this._atLeastEvery;
    }
    if (this._computeGroup !== undefined) {
      hasAnyValues = true;
      internalValueResult.computeGroup = this._computeGroup;
    }
    if (this._continuous !== undefined) {
      hasAnyValues = true;
      internalValueResult.continuous = this._continuous;
    }
    if (this._cronExpression !== undefined) {
      hasAnyValues = true;
      internalValueResult.cronExpression = this._cronExpression;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._fileArrival?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.fileArrival = this._fileArrival?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceSchedule | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._atLeastEvery = undefined;
      this._computeGroup = undefined;
      this._continuous = undefined;
      this._cronExpression = undefined;
      this._enabled = undefined;
      this._fileArrival.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._atLeastEvery = value.atLeastEvery;
      this._computeGroup = value.computeGroup;
      this._continuous = value.continuous;
      this._cronExpression = value.cronExpression;
      this._enabled = value.enabled;
      this._fileArrival.internalValue = value.fileArrival;
    }
  }

  // at_least_every - computed: false, optional: true, required: false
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

  // compute_group - computed: false, optional: true, required: false
  private _computeGroup?: string; 
  public get computeGroup() {
    return this.getStringAttribute('compute_group');
  }
  public set computeGroup(value: string) {
    this._computeGroup = value;
  }
  public resetComputeGroup() {
    this._computeGroup = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get computeGroupInput() {
    return this._computeGroup;
  }

  // continuous - computed: false, optional: true, required: false
  private _continuous?: boolean | cdktn.IResolvable; 
  public get continuous() {
    return this.getBooleanAttribute('continuous');
  }
  public set continuous(value: boolean | cdktn.IResolvable) {
    this._continuous = value;
  }
  public resetContinuous() {
    this._continuous = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get continuousInput() {
    return this._continuous;
  }

  // cron_expression - computed: false, optional: true, required: false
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

  // enabled - computed: false, optional: true, required: false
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

  // file_arrival - computed: false, optional: true, required: false
  private _fileArrival = new LakewatchDatasourceScheduleFileArrivalOutputReference(this, "file_arrival");
  public get fileArrival() {
    return this._fileArrival;
  }
  public putFileArrival(value: LakewatchDatasourceScheduleFileArrival) {
    this._fileArrival.internalValue = value;
  }
  public resetFileArrival() {
    this._fileArrival.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fileArrivalInput() {
    return this._fileArrival.internalValue;
  }
}
export interface LakewatchDatasourceStatusIngestionJob {
}

export function lakewatchDatasourceStatusIngestionJobToTerraform(struct?: LakewatchDatasourceStatusIngestionJob): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceStatusIngestionJobToHclTerraform(struct?: LakewatchDatasourceStatusIngestionJob): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceStatusIngestionJobOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceStatusIngestionJob | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceStatusIngestionJob | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // create_time - computed: true, optional: false, required: false
  public get createTime() {
    return this.getStringAttribute('create_time');
  }

  // job_id - computed: true, optional: false, required: false
  public get jobId() {
    return this.getStringAttribute('job_id');
  }

  // last_complete_time - computed: true, optional: false, required: false
  public get lastCompleteTime() {
    return this.getStringAttribute('last_complete_time');
  }

  // last_error_message - computed: true, optional: false, required: false
  public get lastErrorMessage() {
    return this.getStringAttribute('last_error_message');
  }

  // last_start_time - computed: true, optional: false, required: false
  public get lastStartTime() {
    return this.getStringAttribute('last_start_time');
  }

  // last_status_change_time - computed: true, optional: false, required: false
  public get lastStatusChangeTime() {
    return this.getStringAttribute('last_status_change_time');
  }

  // lifecycle_state - computed: true, optional: false, required: false
  public get lifecycleState() {
    return this.getStringAttribute('lifecycle_state');
  }

  // pipeline_id - computed: true, optional: false, required: false
  public get pipelineId() {
    return this.getStringAttribute('pipeline_id');
  }

  // run_state - computed: true, optional: false, required: false
  public get runState() {
    return this.getStringAttribute('run_state');
  }
}
export interface LakewatchDatasourceStatusIngestionPipeline {
}

export function lakewatchDatasourceStatusIngestionPipelineToTerraform(struct?: LakewatchDatasourceStatusIngestionPipeline): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceStatusIngestionPipelineToHclTerraform(struct?: LakewatchDatasourceStatusIngestionPipeline): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceStatusIngestionPipelineOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceStatusIngestionPipeline | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceStatusIngestionPipeline | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // create_time - computed: true, optional: false, required: false
  public get createTime() {
    return this.getStringAttribute('create_time');
  }

  // job_id - computed: true, optional: false, required: false
  public get jobId() {
    return this.getStringAttribute('job_id');
  }

  // last_complete_time - computed: true, optional: false, required: false
  public get lastCompleteTime() {
    return this.getStringAttribute('last_complete_time');
  }

  // last_error_message - computed: true, optional: false, required: false
  public get lastErrorMessage() {
    return this.getStringAttribute('last_error_message');
  }

  // last_start_time - computed: true, optional: false, required: false
  public get lastStartTime() {
    return this.getStringAttribute('last_start_time');
  }

  // last_status_change_time - computed: true, optional: false, required: false
  public get lastStatusChangeTime() {
    return this.getStringAttribute('last_status_change_time');
  }

  // lifecycle_state - computed: true, optional: false, required: false
  public get lifecycleState() {
    return this.getStringAttribute('lifecycle_state');
  }

  // pipeline_id - computed: true, optional: false, required: false
  public get pipelineId() {
    return this.getStringAttribute('pipeline_id');
  }

  // run_state - computed: true, optional: false, required: false
  public get runState() {
    return this.getStringAttribute('run_state');
  }
}
export interface LakewatchDatasourceStatus {
}

export function lakewatchDatasourceStatusToTerraform(struct?: LakewatchDatasourceStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function lakewatchDatasourceStatusToHclTerraform(struct?: LakewatchDatasourceStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class LakewatchDatasourceStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceStatus | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // ingestion_job - computed: true, optional: false, required: false
  private _ingestionJob = new LakewatchDatasourceStatusIngestionJobOutputReference(this, "ingestion_job");
  public get ingestionJob() {
    return this._ingestionJob;
  }

  // ingestion_pipeline - computed: true, optional: false, required: false
  private _ingestionPipeline = new LakewatchDatasourceStatusIngestionPipelineOutputReference(this, "ingestion_pipeline");
  public get ingestionPipeline() {
    return this._ingestionPipeline;
  }
}
export interface LakewatchDatasourceUnityCatalogConnection {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#configuration LakewatchDatasource#configuration}
  */
  readonly configuration?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#connection_name LakewatchDatasource#connection_name}
  */
  readonly connectionName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#ingest_historical_data LakewatchDatasource#ingest_historical_data}
  */
  readonly ingestHistoricalData?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#start_time LakewatchDatasource#start_time}
  */
  readonly startTime?: string;
}

export function lakewatchDatasourceUnityCatalogConnectionToTerraform(struct?: LakewatchDatasourceUnityCatalogConnection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    configuration: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.configuration),
    connection_name: cdktn.stringToTerraform(struct!.connectionName),
    ingest_historical_data: cdktn.booleanToTerraform(struct!.ingestHistoricalData),
    start_time: cdktn.stringToTerraform(struct!.startTime),
  }
}


export function lakewatchDatasourceUnityCatalogConnectionToHclTerraform(struct?: LakewatchDatasourceUnityCatalogConnection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    configuration: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.configuration),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    connection_name: {
      value: cdktn.stringToHclTerraform(struct!.connectionName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ingest_historical_data: {
      value: cdktn.booleanToHclTerraform(struct!.ingestHistoricalData),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    start_time: {
      value: cdktn.stringToHclTerraform(struct!.startTime),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceUnityCatalogConnectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceUnityCatalogConnection | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._configuration !== undefined) {
      hasAnyValues = true;
      internalValueResult.configuration = this._configuration;
    }
    if (this._connectionName !== undefined) {
      hasAnyValues = true;
      internalValueResult.connectionName = this._connectionName;
    }
    if (this._ingestHistoricalData !== undefined) {
      hasAnyValues = true;
      internalValueResult.ingestHistoricalData = this._ingestHistoricalData;
    }
    if (this._startTime !== undefined) {
      hasAnyValues = true;
      internalValueResult.startTime = this._startTime;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceUnityCatalogConnection | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._configuration = undefined;
      this._connectionName = undefined;
      this._ingestHistoricalData = undefined;
      this._startTime = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._configuration = value.configuration;
      this._connectionName = value.connectionName;
      this._ingestHistoricalData = value.ingestHistoricalData;
      this._startTime = value.startTime;
    }
  }

  // configuration - computed: false, optional: true, required: false
  private _configuration?: { [key: string]: string }; 
  public get configuration() {
    return this.getStringMapAttribute('configuration');
  }
  public set configuration(value: { [key: string]: string }) {
    this._configuration = value;
  }
  public resetConfiguration() {
    this._configuration = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get configurationInput() {
    return this._configuration;
  }

  // connection_name - computed: false, optional: false, required: true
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

  // connector - computed: true, optional: false, required: false
  public get connector() {
    return this.getStringAttribute('connector');
  }

  // effective_start_time - computed: true, optional: false, required: false
  public get effectiveStartTime() {
    return this.getStringAttribute('effective_start_time');
  }

  // ingest_historical_data - computed: false, optional: true, required: false
  private _ingestHistoricalData?: boolean | cdktn.IResolvable; 
  public get ingestHistoricalData() {
    return this.getBooleanAttribute('ingest_historical_data');
  }
  public set ingestHistoricalData(value: boolean | cdktn.IResolvable) {
    this._ingestHistoricalData = value;
  }
  public resetIngestHistoricalData() {
    this._ingestHistoricalData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ingestHistoricalDataInput() {
    return this._ingestHistoricalData;
  }

  // start_time - computed: false, optional: true, required: false
  private _startTime?: string; 
  public get startTime() {
    return this.getStringAttribute('start_time');
  }
  public set startTime(value: string) {
    this._startTime = value;
  }
  public resetStartTime() {
    this._startTime = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startTimeInput() {
    return this._startTime;
  }
}
export interface LakewatchDatasourceUpdatedBy {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#display_name LakewatchDatasource#display_name}
  */
  readonly displayName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#email LakewatchDatasource#email}
  */
  readonly email?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#id LakewatchDatasource#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#principal_type LakewatchDatasource#principal_type}
  */
  readonly principalType?: string;
}

export function lakewatchDatasourceUpdatedByToTerraform(struct?: LakewatchDatasourceUpdatedBy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    display_name: cdktn.stringToTerraform(struct!.displayName),
    email: cdktn.stringToTerraform(struct!.email),
    id: cdktn.stringToTerraform(struct!.id),
    principal_type: cdktn.stringToTerraform(struct!.principalType),
  }
}


export function lakewatchDatasourceUpdatedByToHclTerraform(struct?: LakewatchDatasourceUpdatedBy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    display_name: {
      value: cdktn.stringToHclTerraform(struct!.displayName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    email: {
      value: cdktn.stringToHclTerraform(struct!.email),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    principal_type: {
      value: cdktn.stringToHclTerraform(struct!.principalType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class LakewatchDatasourceUpdatedByOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): LakewatchDatasourceUpdatedBy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._displayName !== undefined) {
      hasAnyValues = true;
      internalValueResult.displayName = this._displayName;
    }
    if (this._email !== undefined) {
      hasAnyValues = true;
      internalValueResult.email = this._email;
    }
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._principalType !== undefined) {
      hasAnyValues = true;
      internalValueResult.principalType = this._principalType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: LakewatchDatasourceUpdatedBy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._displayName = undefined;
      this._email = undefined;
      this._id = undefined;
      this._principalType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._displayName = value.displayName;
      this._email = value.email;
      this._id = value.id;
      this._principalType = value.principalType;
    }
  }

  // display_name - computed: true, optional: true, required: false
  private _displayName?: string; 
  public get displayName() {
    return this.getStringAttribute('display_name');
  }
  public set displayName(value: string) {
    this._displayName = value;
  }
  public resetDisplayName() {
    this._displayName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNameInput() {
    return this._displayName;
  }

  // email - computed: true, optional: true, required: false
  private _email?: string; 
  public get email() {
    return this.getStringAttribute('email');
  }
  public set email(value: string) {
    this._email = value;
  }
  public resetEmail() {
    this._email = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get emailInput() {
    return this._email;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // principal_type - computed: true, optional: true, required: false
  private _principalType?: string; 
  public get principalType() {
    return this.getStringAttribute('principal_type');
  }
  public set principalType(value: string) {
    this._principalType = value;
  }
  public resetPrincipalType() {
    this._principalType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get principalTypeInput() {
    return this._principalType;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource databricks_lakewatch_datasource}
*/
export class LakewatchDatasource extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "databricks_lakewatch_datasource";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a LakewatchDatasource resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the LakewatchDatasource to import
  * @param importFromId The id of the existing LakewatchDatasource that should be imported. Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the LakewatchDatasource to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "databricks_lakewatch_datasource", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/lakewatch_datasource databricks_lakewatch_datasource} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options LakewatchDatasourceConfig
  */
  public constructor(scope: Construct, id: string, config: LakewatchDatasourceConfig) {
    super(scope, id, {
      terraformResourceType: 'databricks_lakewatch_datasource',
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
    this._annotations = config.annotations;
    this._autoloader.internalValue = config.autoloader;
    this._catalogName = config.catalogName;
    this._computeMode = config.computeMode;
    this._datasourceName = config.datasourceName;
    this._description = config.description;
    this._eventRecoveryQueue.internalValue = config.eventRecoveryQueue;
    this._existingTable.internalValue = config.existingTable;
    this._healthChecks.internalValue = config.healthChecks;
    this._parsers.internalValue = config.parsers;
    this._providerConfig.internalValue = config.providerConfig;
    this._runAsPrincipal = config.runAsPrincipal;
    this._schedule.internalValue = config.schedule;
    this._schemaName = config.schemaName;
    this._unityCatalogConnection.internalValue = config.unityCatalogConnection;
    this._warehouseId = config.warehouseId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // annotations - computed: false, optional: true, required: false
  private _annotations?: { [key: string]: string }; 
  public get annotations() {
    return this.getStringMapAttribute('annotations');
  }
  public set annotations(value: { [key: string]: string }) {
    this._annotations = value;
  }
  public resetAnnotations() {
    this._annotations = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get annotationsInput() {
    return this._annotations;
  }

  // autoloader - computed: false, optional: true, required: false
  private _autoloader = new LakewatchDatasourceAutoloaderOutputReference(this, "autoloader");
  public get autoloader() {
    return this._autoloader;
  }
  public putAutoloader(value: LakewatchDatasourceAutoloader) {
    this._autoloader.internalValue = value;
  }
  public resetAutoloader() {
    this._autoloader.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoloaderInput() {
    return this._autoloader.internalValue;
  }

  // catalog_name - computed: false, optional: false, required: true
  private _catalogName?: string; 
  public get catalogName() {
    return this.getStringAttribute('catalog_name');
  }
  public set catalogName(value: string) {
    this._catalogName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get catalogNameInput() {
    return this._catalogName;
  }

  // compute_mode - computed: false, optional: true, required: false
  private _computeMode?: string; 
  public get computeMode() {
    return this.getStringAttribute('compute_mode');
  }
  public set computeMode(value: string) {
    this._computeMode = value;
  }
  public resetComputeMode() {
    this._computeMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get computeModeInput() {
    return this._computeMode;
  }

  // compute_workspace_id - computed: true, optional: false, required: false
  public get computeWorkspaceId() {
    return this.getStringAttribute('compute_workspace_id');
  }

  // create_time - computed: true, optional: false, required: false
  public get createTime() {
    return this.getStringAttribute('create_time');
  }

  // created_by - computed: true, optional: false, required: false
  private _createdBy = new LakewatchDatasourceCreatedByOutputReference(this, "created_by");
  public get createdBy() {
    return this._createdBy;
  }

  // datasource_id - computed: true, optional: false, required: false
  public get datasourceId() {
    return this.getStringAttribute('datasource_id');
  }

  // datasource_name - computed: false, optional: false, required: true
  private _datasourceName?: string; 
  public get datasourceName() {
    return this.getStringAttribute('datasource_name');
  }
  public set datasourceName(value: string) {
    this._datasourceName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get datasourceNameInput() {
    return this._datasourceName;
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
  }

  // effective_catalog_name - computed: true, optional: false, required: false
  public get effectiveCatalogName() {
    return this.getStringAttribute('effective_catalog_name');
  }

  // effective_datasource_name - computed: true, optional: false, required: false
  public get effectiveDatasourceName() {
    return this.getStringAttribute('effective_datasource_name');
  }

  // effective_event_recovery_queue - computed: true, optional: false, required: false
  private _effectiveEventRecoveryQueue = new LakewatchDatasourceEffectiveEventRecoveryQueueOutputReference(this, "effective_event_recovery_queue");
  public get effectiveEventRecoveryQueue() {
    return this._effectiveEventRecoveryQueue;
  }

  // effective_health_checks - computed: true, optional: false, required: false
  private _effectiveHealthChecks = new LakewatchDatasourceEffectiveHealthChecksOutputReference(this, "effective_health_checks");
  public get effectiveHealthChecks() {
    return this._effectiveHealthChecks;
  }

  // effective_run_as_principal - computed: true, optional: false, required: false
  public get effectiveRunAsPrincipal() {
    return this.getStringAttribute('effective_run_as_principal');
  }

  // effective_schema_name - computed: true, optional: false, required: false
  public get effectiveSchemaName() {
    return this.getStringAttribute('effective_schema_name');
  }

  // etag - computed: true, optional: false, required: false
  public get etag() {
    return this.getStringAttribute('etag');
  }

  // event_recovery_queue - computed: false, optional: true, required: false
  private _eventRecoveryQueue = new LakewatchDatasourceEventRecoveryQueueOutputReference(this, "event_recovery_queue");
  public get eventRecoveryQueue() {
    return this._eventRecoveryQueue;
  }
  public putEventRecoveryQueue(value: LakewatchDatasourceEventRecoveryQueue) {
    this._eventRecoveryQueue.internalValue = value;
  }
  public resetEventRecoveryQueue() {
    this._eventRecoveryQueue.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventRecoveryQueueInput() {
    return this._eventRecoveryQueue.internalValue;
  }

  // existing_table - computed: false, optional: true, required: false
  private _existingTable = new LakewatchDatasourceExistingTableOutputReference(this, "existing_table");
  public get existingTable() {
    return this._existingTable;
  }
  public putExistingTable(value: LakewatchDatasourceExistingTable) {
    this._existingTable.internalValue = value;
  }
  public resetExistingTable() {
    this._existingTable.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get existingTableInput() {
    return this._existingTable.internalValue;
  }

  // health_checks - computed: false, optional: true, required: false
  private _healthChecks = new LakewatchDatasourceHealthChecksOutputReference(this, "health_checks");
  public get healthChecks() {
    return this._healthChecks;
  }
  public putHealthChecks(value: LakewatchDatasourceHealthChecks) {
    this._healthChecks.internalValue = value;
  }
  public resetHealthChecks() {
    this._healthChecks.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get healthChecksInput() {
    return this._healthChecks.internalValue;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // owner - computed: true, optional: false, required: false
  private _owner = new LakewatchDatasourceOwnerOutputReference(this, "owner");
  public get owner() {
    return this._owner;
  }

  // parsers - computed: false, optional: true, required: false
  private _parsers = new LakewatchDatasourceParsersList(this, "parsers", false);
  public get parsers() {
    return this._parsers;
  }
  public putParsers(value: LakewatchDatasourceParsers[] | cdktn.IResolvable) {
    this._parsers.internalValue = value;
  }
  public resetParsers() {
    this._parsers.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get parsersInput() {
    return this._parsers.internalValue;
  }

  // provider_config - computed: true, optional: true, required: false
  private _providerConfig = new LakewatchDatasourceProviderConfigOutputReference(this, "provider_config");
  public get providerConfig() {
    return this._providerConfig;
  }
  public putProviderConfig(value: LakewatchDatasourceProviderConfig) {
    this._providerConfig.internalValue = value;
  }
  public resetProviderConfig() {
    this._providerConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerConfigInput() {
    return this._providerConfig.internalValue;
  }

  // run_as_principal - computed: false, optional: true, required: false
  private _runAsPrincipal?: string; 
  public get runAsPrincipal() {
    return this.getStringAttribute('run_as_principal');
  }
  public set runAsPrincipal(value: string) {
    this._runAsPrincipal = value;
  }
  public resetRunAsPrincipal() {
    this._runAsPrincipal = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get runAsPrincipalInput() {
    return this._runAsPrincipal;
  }

  // schedule - computed: false, optional: false, required: true
  private _schedule = new LakewatchDatasourceScheduleOutputReference(this, "schedule");
  public get schedule() {
    return this._schedule;
  }
  public putSchedule(value: LakewatchDatasourceSchedule) {
    this._schedule.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scheduleInput() {
    return this._schedule.internalValue;
  }

  // schema_name - computed: false, optional: false, required: true
  private _schemaName?: string; 
  public get schemaName() {
    return this.getStringAttribute('schema_name');
  }
  public set schemaName(value: string) {
    this._schemaName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get schemaNameInput() {
    return this._schemaName;
  }

  // status - computed: true, optional: false, required: false
  private _status = new LakewatchDatasourceStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }

  // unity_catalog_connection - computed: false, optional: true, required: false
  private _unityCatalogConnection = new LakewatchDatasourceUnityCatalogConnectionOutputReference(this, "unity_catalog_connection");
  public get unityCatalogConnection() {
    return this._unityCatalogConnection;
  }
  public putUnityCatalogConnection(value: LakewatchDatasourceUnityCatalogConnection) {
    this._unityCatalogConnection.internalValue = value;
  }
  public resetUnityCatalogConnection() {
    this._unityCatalogConnection.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get unityCatalogConnectionInput() {
    return this._unityCatalogConnection.internalValue;
  }

  // update_time - computed: true, optional: false, required: false
  public get updateTime() {
    return this.getStringAttribute('update_time');
  }

  // updated_by - computed: true, optional: false, required: false
  private _updatedBy = new LakewatchDatasourceUpdatedByOutputReference(this, "updated_by");
  public get updatedBy() {
    return this._updatedBy;
  }

  // version - computed: true, optional: false, required: false
  public get version() {
    return this.getNumberAttribute('version');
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      annotations: cdktn.hashMapper(cdktn.stringToTerraform)(this._annotations),
      autoloader: lakewatchDatasourceAutoloaderToTerraform(this._autoloader.internalValue),
      catalog_name: cdktn.stringToTerraform(this._catalogName),
      compute_mode: cdktn.stringToTerraform(this._computeMode),
      datasource_name: cdktn.stringToTerraform(this._datasourceName),
      description: cdktn.stringToTerraform(this._description),
      event_recovery_queue: lakewatchDatasourceEventRecoveryQueueToTerraform(this._eventRecoveryQueue.internalValue),
      existing_table: lakewatchDatasourceExistingTableToTerraform(this._existingTable.internalValue),
      health_checks: lakewatchDatasourceHealthChecksToTerraform(this._healthChecks.internalValue),
      parsers: cdktn.listMapper(lakewatchDatasourceParsersToTerraform, false)(this._parsers.internalValue),
      provider_config: lakewatchDatasourceProviderConfigToTerraform(this._providerConfig.internalValue),
      run_as_principal: cdktn.stringToTerraform(this._runAsPrincipal),
      schedule: lakewatchDatasourceScheduleToTerraform(this._schedule.internalValue),
      schema_name: cdktn.stringToTerraform(this._schemaName),
      unity_catalog_connection: lakewatchDatasourceUnityCatalogConnectionToTerraform(this._unityCatalogConnection.internalValue),
      warehouse_id: cdktn.stringToTerraform(this._warehouseId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      annotations: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._annotations),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      autoloader: {
        value: lakewatchDatasourceAutoloaderToHclTerraform(this._autoloader.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceAutoloader",
      },
      catalog_name: {
        value: cdktn.stringToHclTerraform(this._catalogName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      compute_mode: {
        value: cdktn.stringToHclTerraform(this._computeMode),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      datasource_name: {
        value: cdktn.stringToHclTerraform(this._datasourceName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      description: {
        value: cdktn.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      event_recovery_queue: {
        value: lakewatchDatasourceEventRecoveryQueueToHclTerraform(this._eventRecoveryQueue.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceEventRecoveryQueue",
      },
      existing_table: {
        value: lakewatchDatasourceExistingTableToHclTerraform(this._existingTable.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceExistingTable",
      },
      health_checks: {
        value: lakewatchDatasourceHealthChecksToHclTerraform(this._healthChecks.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceHealthChecks",
      },
      parsers: {
        value: cdktn.listMapperHcl(lakewatchDatasourceParsersToHclTerraform, false)(this._parsers.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "LakewatchDatasourceParsersList",
      },
      provider_config: {
        value: lakewatchDatasourceProviderConfigToHclTerraform(this._providerConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceProviderConfig",
      },
      run_as_principal: {
        value: cdktn.stringToHclTerraform(this._runAsPrincipal),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      schedule: {
        value: lakewatchDatasourceScheduleToHclTerraform(this._schedule.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceSchedule",
      },
      schema_name: {
        value: cdktn.stringToHclTerraform(this._schemaName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      unity_catalog_connection: {
        value: lakewatchDatasourceUnityCatalogConnectionToHclTerraform(this._unityCatalogConnection.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "LakewatchDatasourceUnityCatalogConnection",
      },
      warehouse_id: {
        value: cdktn.stringToHclTerraform(this._warehouseId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}

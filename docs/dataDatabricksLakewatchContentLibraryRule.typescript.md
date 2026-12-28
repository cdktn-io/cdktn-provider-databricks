# `dataDatabricksLakewatchContentLibraryRule` Submodule <a name="`dataDatabricksLakewatchContentLibraryRule` Submodule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksLakewatchContentLibraryRule <a name="DataDatabricksLakewatchContentLibraryRule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule | databricks_lakewatch_content_library_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule(scope: Construct, id: string, config: DataDatabricksLakewatchContentLibraryRuleConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig">DataDatabricksLakewatchContentLibraryRuleConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig">DataDatabricksLakewatchContentLibraryRuleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig"></a>

```typescript
public putProviderConfig(value: DataDatabricksLakewatchContentLibraryRuleProviderConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetProviderConfig"></a>

```typescript
public resetProviderConfig(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRule resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksLakewatchContentLibraryRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksLakewatchContentLibraryRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksLakewatchContentLibraryRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.contentResourceId">contentResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.displayName">displayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTactics">mitreTactics</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniqueIds">mitreTechniqueIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniques">mitreTechniques</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.parserIds">parserIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference">DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.resource">resource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.ruleType">ruleType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.severity">severity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.template">template</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfigInput">providerConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `contentResourceId`<sup>Required</sup> <a name="contentResourceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.contentResourceId"></a>

```typescript
public readonly contentResourceId: string;
```

- *Type:* string

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.displayName"></a>

```typescript
public readonly displayName: string;
```

- *Type:* string

---

##### `mitreTactics`<sup>Required</sup> <a name="mitreTactics" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTactics"></a>

```typescript
public readonly mitreTactics: string[];
```

- *Type:* string[]

---

##### `mitreTechniqueIds`<sup>Required</sup> <a name="mitreTechniqueIds" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniqueIds"></a>

```typescript
public readonly mitreTechniqueIds: string[];
```

- *Type:* string[]

---

##### `mitreTechniques`<sup>Required</sup> <a name="mitreTechniques" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniques"></a>

```typescript
public readonly mitreTechniques: string[];
```

- *Type:* string[]

---

##### `parserIds`<sup>Required</sup> <a name="parserIds" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.parserIds"></a>

```typescript
public readonly parserIds: string[];
```

- *Type:* string[]

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfig"></a>

```typescript
public readonly providerConfig: DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference">DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference</a>

---

##### `resource`<sup>Required</sup> <a name="resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.resource"></a>

```typescript
public readonly resource: string;
```

- *Type:* string

---

##### `ruleType`<sup>Required</sup> <a name="ruleType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.ruleType"></a>

```typescript
public readonly ruleType: string;
```

- *Type:* string

---

##### `severity`<sup>Required</sup> <a name="severity" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.severity"></a>

```typescript
public readonly severity: string;
```

- *Type:* string

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.template"></a>

```typescript
public readonly template: DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfigInput"></a>

```typescript
public readonly providerConfigInput: IResolvable | DataDatabricksLakewatchContentLibraryRuleProviderConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksLakewatchContentLibraryRuleConfig <a name="DataDatabricksLakewatchContentLibraryRuleConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleConfig: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#name \| DataDatabricksLakewatchContentLibraryRule#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#provider_config \| DataDatabricksLakewatchContentLibraryRule#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#name | DataDatabricksLakewatchContentLibraryRule#name}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.providerConfig"></a>

```typescript
public readonly providerConfig: DataDatabricksLakewatchContentLibraryRuleProviderConfig;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#provider_config | DataDatabricksLakewatchContentLibraryRule#provider_config}.

---

### DataDatabricksLakewatchContentLibraryRuleProviderConfig <a name="DataDatabricksLakewatchContentLibraryRuleProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleProviderConfig: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.property.workspaceId">workspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#workspace_id \| DataDatabricksLakewatchContentLibraryRule#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.property.workspaceId"></a>

```typescript
public readonly workspaceId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#workspace_id | DataDatabricksLakewatchContentLibraryRule#workspace_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplate <a name="DataDatabricksLakewatchContentLibraryRuleTemplate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplate: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate = { ... }
```


### DataDatabricksLakewatchContentLibraryRuleTemplateBatch <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatch" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateBatch: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#custom \| DataDatabricksLakewatchContentLibraryRule#custom}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.sql">sql</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sql \| DataDatabricksLakewatchContentLibraryRule#sql}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.warehouseId">warehouseId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#warehouse_id \| DataDatabricksLakewatchContentLibraryRule#warehouse_id}. |

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.custom"></a>

```typescript
public readonly custom: DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#custom | DataDatabricksLakewatchContentLibraryRule#custom}.

---

##### `sql`<sup>Optional</sup> <a name="sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.sql"></a>

```typescript
public readonly sql: DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sql | DataDatabricksLakewatchContentLibraryRule#sql}.

---

##### `warehouseId`<sup>Optional</sup> <a name="warehouseId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.warehouseId"></a>

```typescript
public readonly warehouseId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#warehouse_id | DataDatabricksLakewatchContentLibraryRule#warehouse_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.notebook">notebook</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#notebook \| DataDatabricksLakewatchContentLibraryRule#notebook}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.options">options</a></code> | <code>{[ key: string ]: string}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#options \| DataDatabricksLakewatchContentLibraryRule#options}. |

---

##### `notebook`<sup>Required</sup> <a name="notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.notebook"></a>

```typescript
public readonly notebook: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#notebook | DataDatabricksLakewatchContentLibraryRule#notebook}.

---

##### `options`<sup>Optional</sup> <a name="options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.options"></a>

```typescript
public readonly options: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#options | DataDatabricksLakewatchContentLibraryRule#options}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateBatchSql: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.query">query</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#query \| DataDatabricksLakewatchContentLibraryRule#query}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultCatalogName">defaultCatalogName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name \| DataDatabricksLakewatchContentLibraryRule#default_catalog_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultSchemaName">defaultSchemaName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name \| DataDatabricksLakewatchContentLibraryRule#default_schema_name}. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#query | DataDatabricksLakewatchContentLibraryRule#query}.

---

##### `defaultCatalogName`<sup>Optional</sup> <a name="defaultCatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultCatalogName"></a>

```typescript
public readonly defaultCatalogName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name | DataDatabricksLakewatchContentLibraryRule#default_catalog_name}.

---

##### `defaultSchemaName`<sup>Optional</sup> <a name="defaultSchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultSchemaName"></a>

```typescript
public readonly defaultSchemaName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name | DataDatabricksLakewatchContentLibraryRule#default_schema_name}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateMitre <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitre" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateMitre: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechnique">subTechnique</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique \| DataDatabricksLakewatchContentLibraryRule#sub_technique}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechniqueId">subTechniqueId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique_id \| DataDatabricksLakewatchContentLibraryRule#sub_technique_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.tactic">tactic</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#tactic \| DataDatabricksLakewatchContentLibraryRule#tactic}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.taxonomy">taxonomy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#taxonomy \| DataDatabricksLakewatchContentLibraryRule#taxonomy}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.technique">technique</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique \| DataDatabricksLakewatchContentLibraryRule#technique}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.techniqueId">techniqueId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique_id \| DataDatabricksLakewatchContentLibraryRule#technique_id}. |

---

##### `subTechnique`<sup>Optional</sup> <a name="subTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechnique"></a>

```typescript
public readonly subTechnique: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique | DataDatabricksLakewatchContentLibraryRule#sub_technique}.

---

##### `subTechniqueId`<sup>Optional</sup> <a name="subTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechniqueId"></a>

```typescript
public readonly subTechniqueId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#sub_technique_id | DataDatabricksLakewatchContentLibraryRule#sub_technique_id}.

---

##### `tactic`<sup>Optional</sup> <a name="tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.tactic"></a>

```typescript
public readonly tactic: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#tactic | DataDatabricksLakewatchContentLibraryRule#tactic}.

---

##### `taxonomy`<sup>Optional</sup> <a name="taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.taxonomy"></a>

```typescript
public readonly taxonomy: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#taxonomy | DataDatabricksLakewatchContentLibraryRule#taxonomy}.

---

##### `technique`<sup>Optional</sup> <a name="technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.technique"></a>

```typescript
public readonly technique: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique | DataDatabricksLakewatchContentLibraryRule#technique}.

---

##### `techniqueId`<sup>Optional</sup> <a name="techniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.techniqueId"></a>

```typescript
public readonly techniqueId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#technique_id | DataDatabricksLakewatchContentLibraryRule#technique_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateOutput <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateOutput: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.context">context</a></code> | <code>{[ key: string ]: string}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#context \| DataDatabricksLakewatchContentLibraryRule#context}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.defaultContext">defaultContext</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_context \| DataDatabricksLakewatchContentLibraryRule#default_context}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.eventTimeColumn">eventTimeColumn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#event_time_column \| DataDatabricksLakewatchContentLibraryRule#event_time_column}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.summary">summary</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#summary \| DataDatabricksLakewatchContentLibraryRule#summary}. |

---

##### `context`<sup>Optional</sup> <a name="context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.context"></a>

```typescript
public readonly context: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#context | DataDatabricksLakewatchContentLibraryRule#context}.

---

##### `defaultContext`<sup>Optional</sup> <a name="defaultContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.defaultContext"></a>

```typescript
public readonly defaultContext: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#default_context | DataDatabricksLakewatchContentLibraryRule#default_context}.

---

##### `eventTimeColumn`<sup>Optional</sup> <a name="eventTimeColumn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.eventTimeColumn"></a>

```typescript
public readonly eventTimeColumn: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#event_time_column | DataDatabricksLakewatchContentLibraryRule#event_time_column}.

---

##### `summary`<sup>Optional</sup> <a name="summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.summary"></a>

```typescript
public readonly summary: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#summary | DataDatabricksLakewatchContentLibraryRule#summary}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateSchedule <a name="DataDatabricksLakewatchContentLibraryRuleTemplateSchedule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateSchedule: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.atLeastEvery">atLeastEvery</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#at_least_every \| DataDatabricksLakewatchContentLibraryRule#at_least_every}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.cronExpression">cronExpression</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#cron_expression \| DataDatabricksLakewatchContentLibraryRule#cron_expression}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#enabled \| DataDatabricksLakewatchContentLibraryRule#enabled}. |

---

##### `atLeastEvery`<sup>Optional</sup> <a name="atLeastEvery" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.atLeastEvery"></a>

```typescript
public readonly atLeastEvery: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#at_least_every | DataDatabricksLakewatchContentLibraryRule#at_least_every}.

---

##### `cronExpression`<sup>Optional</sup> <a name="cronExpression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.cronExpression"></a>

```typescript
public readonly cronExpression: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#cron_expression | DataDatabricksLakewatchContentLibraryRule#cron_expression}.

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#enabled | DataDatabricksLakewatchContentLibraryRule#enabled}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreaming <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreaming" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateStreaming: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.predicate">predicate</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#predicate \| DataDatabricksLakewatchContentLibraryRule#predicate}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.source">source</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#source \| DataDatabricksLakewatchContentLibraryRule#source}. |

---

##### `predicate`<sup>Required</sup> <a name="predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.predicate"></a>

```typescript
public readonly predicate: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#predicate | DataDatabricksLakewatchContentLibraryRule#predicate}.

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.source"></a>

```typescript
public readonly source: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#source | DataDatabricksLakewatchContentLibraryRule#source}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.property.expression">expression</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#expression \| DataDatabricksLakewatchContentLibraryRule#expression}. |

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.property.expression"></a>

```typescript
public readonly expression: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#expression | DataDatabricksLakewatchContentLibraryRule#expression}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.property.table">table</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#table \| DataDatabricksLakewatchContentLibraryRule#table}. |

---

##### `table`<sup>Required</sup> <a name="table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.property.table"></a>

```typescript
public readonly table: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#table | DataDatabricksLakewatchContentLibraryRule#table}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateTableParameters: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters = { ... }
```


### DataDatabricksLakewatchContentLibraryRuleTemplateTimerange <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTimerange" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

const dataDatabricksLakewatchContentLibraryRuleTemplateTimerange: dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.property.extendLookback">extendLookback</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#extend_lookback \| DataDatabricksLakewatchContentLibraryRule#extend_lookback}. |

---

##### `extendLookback`<sup>Optional</sup> <a name="extendLookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.property.extendLookback"></a>

```typescript
public readonly extendLookback: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/lakewatch_content_library_rule#extend_lookback | DataDatabricksLakewatchContentLibraryRule#extend_lookback}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resetWorkspaceId"></a>

```typescript
public resetWorkspaceId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceIdInput"></a>

```typescript
public readonly workspaceIdInput: string;
```

- *Type:* string

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceId"></a>

```typescript
public readonly workspaceId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksLakewatchContentLibraryRuleProviderConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resetOptions">resetOptions</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetOptions` <a name="resetOptions" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resetOptions"></a>

```typescript
public resetOptions(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebookInput">notebookInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.optionsInput">optionsInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebook">notebook</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.options">options</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `notebookInput`<sup>Optional</sup> <a name="notebookInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebookInput"></a>

```typescript
public readonly notebookInput: string;
```

- *Type:* string

---

##### `optionsInput`<sup>Optional</sup> <a name="optionsInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.optionsInput"></a>

```typescript
public readonly optionsInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `notebook`<sup>Required</sup> <a name="notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebook"></a>

```typescript
public readonly notebook: string;
```

- *Type:* string

---

##### `options`<sup>Required</sup> <a name="options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.options"></a>

```typescript
public readonly options: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom">putCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql">putSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetCustom">resetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetSql">resetSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetWarehouseId">resetWarehouseId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCustom` <a name="putCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom"></a>

```typescript
public putCustom(value: DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---

##### `putSql` <a name="putSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql"></a>

```typescript
public putSql(value: DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---

##### `resetCustom` <a name="resetCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetCustom"></a>

```typescript
public resetCustom(): void
```

##### `resetSql` <a name="resetSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetSql"></a>

```typescript
public resetSql(): void
```

##### `resetWarehouseId` <a name="resetWarehouseId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetWarehouseId"></a>

```typescript
public resetWarehouseId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sql">sql</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.customInput">customInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sqlInput">sqlInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseIdInput">warehouseIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseId">warehouseId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch">DataDatabricksLakewatchContentLibraryRuleTemplateBatch</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.custom"></a>

```typescript
public readonly custom: DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference</a>

---

##### `sql`<sup>Required</sup> <a name="sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sql"></a>

```typescript
public readonly sql: DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference</a>

---

##### `customInput`<sup>Optional</sup> <a name="customInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.customInput"></a>

```typescript
public readonly customInput: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---

##### `sqlInput`<sup>Optional</sup> <a name="sqlInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sqlInput"></a>

```typescript
public readonly sqlInput: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---

##### `warehouseIdInput`<sup>Optional</sup> <a name="warehouseIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseIdInput"></a>

```typescript
public readonly warehouseIdInput: string;
```

- *Type:* string

---

##### `warehouseId`<sup>Required</sup> <a name="warehouseId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseId"></a>

```typescript
public readonly warehouseId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateBatch;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch">DataDatabricksLakewatchContentLibraryRuleTemplateBatch</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultCatalogName">resetDefaultCatalogName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultSchemaName">resetDefaultSchemaName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDefaultCatalogName` <a name="resetDefaultCatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultCatalogName"></a>

```typescript
public resetDefaultCatalogName(): void
```

##### `resetDefaultSchemaName` <a name="resetDefaultSchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultSchemaName"></a>

```typescript
public resetDefaultSchemaName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogNameInput">defaultCatalogNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaNameInput">defaultSchemaNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.queryInput">queryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogName">defaultCatalogName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaName">defaultSchemaName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.query">query</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `defaultCatalogNameInput`<sup>Optional</sup> <a name="defaultCatalogNameInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogNameInput"></a>

```typescript
public readonly defaultCatalogNameInput: string;
```

- *Type:* string

---

##### `defaultSchemaNameInput`<sup>Optional</sup> <a name="defaultSchemaNameInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaNameInput"></a>

```typescript
public readonly defaultSchemaNameInput: string;
```

- *Type:* string

---

##### `queryInput`<sup>Optional</sup> <a name="queryInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.queryInput"></a>

```typescript
public readonly queryInput: string;
```

- *Type:* string

---

##### `defaultCatalogName`<sup>Required</sup> <a name="defaultCatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogName"></a>

```typescript
public readonly defaultCatalogName: string;
```

- *Type:* string

---

##### `defaultSchemaName`<sup>Required</sup> <a name="defaultSchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaName"></a>

```typescript
public readonly defaultSchemaName: string;
```

- *Type:* string

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.query"></a>

```typescript
public readonly query: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateMitreList <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitreList" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get"></a>

```typescript
public get(index: number): DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksLakewatchContentLibraryRuleTemplateMitre[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>[]

---


### DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechnique">resetSubTechnique</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechniqueId">resetSubTechniqueId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTactic">resetTactic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTaxonomy">resetTaxonomy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechnique">resetTechnique</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechniqueId">resetTechniqueId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSubTechnique` <a name="resetSubTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechnique"></a>

```typescript
public resetSubTechnique(): void
```

##### `resetSubTechniqueId` <a name="resetSubTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechniqueId"></a>

```typescript
public resetSubTechniqueId(): void
```

##### `resetTactic` <a name="resetTactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTactic"></a>

```typescript
public resetTactic(): void
```

##### `resetTaxonomy` <a name="resetTaxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTaxonomy"></a>

```typescript
public resetTaxonomy(): void
```

##### `resetTechnique` <a name="resetTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechnique"></a>

```typescript
public resetTechnique(): void
```

##### `resetTechniqueId` <a name="resetTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechniqueId"></a>

```typescript
public resetTechniqueId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueIdInput">subTechniqueIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueInput">subTechniqueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tacticInput">tacticInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomyInput">taxonomyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueIdInput">techniqueIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueInput">techniqueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechnique">subTechnique</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueId">subTechniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tactic">tactic</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomy">taxonomy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.technique">technique</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueId">techniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `subTechniqueIdInput`<sup>Optional</sup> <a name="subTechniqueIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueIdInput"></a>

```typescript
public readonly subTechniqueIdInput: string;
```

- *Type:* string

---

##### `subTechniqueInput`<sup>Optional</sup> <a name="subTechniqueInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueInput"></a>

```typescript
public readonly subTechniqueInput: string;
```

- *Type:* string

---

##### `tacticInput`<sup>Optional</sup> <a name="tacticInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tacticInput"></a>

```typescript
public readonly tacticInput: string;
```

- *Type:* string

---

##### `taxonomyInput`<sup>Optional</sup> <a name="taxonomyInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomyInput"></a>

```typescript
public readonly taxonomyInput: string;
```

- *Type:* string

---

##### `techniqueIdInput`<sup>Optional</sup> <a name="techniqueIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueIdInput"></a>

```typescript
public readonly techniqueIdInput: string;
```

- *Type:* string

---

##### `techniqueInput`<sup>Optional</sup> <a name="techniqueInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueInput"></a>

```typescript
public readonly techniqueInput: string;
```

- *Type:* string

---

##### `subTechnique`<sup>Required</sup> <a name="subTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechnique"></a>

```typescript
public readonly subTechnique: string;
```

- *Type:* string

---

##### `subTechniqueId`<sup>Required</sup> <a name="subTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueId"></a>

```typescript
public readonly subTechniqueId: string;
```

- *Type:* string

---

##### `tactic`<sup>Required</sup> <a name="tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tactic"></a>

```typescript
public readonly tactic: string;
```

- *Type:* string

---

##### `taxonomy`<sup>Required</sup> <a name="taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomy"></a>

```typescript
public readonly taxonomy: string;
```

- *Type:* string

---

##### `technique`<sup>Required</sup> <a name="technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.technique"></a>

```typescript
public readonly technique: string;
```

- *Type:* string

---

##### `techniqueId`<sup>Required</sup> <a name="techniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueId"></a>

```typescript
public readonly techniqueId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateMitre;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetContext">resetContext</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetDefaultContext">resetDefaultContext</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetEventTimeColumn">resetEventTimeColumn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetSummary">resetSummary</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetContext` <a name="resetContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetContext"></a>

```typescript
public resetContext(): void
```

##### `resetDefaultContext` <a name="resetDefaultContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetDefaultContext"></a>

```typescript
public resetDefaultContext(): void
```

##### `resetEventTimeColumn` <a name="resetEventTimeColumn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetEventTimeColumn"></a>

```typescript
public resetEventTimeColumn(): void
```

##### `resetSummary` <a name="resetSummary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetSummary"></a>

```typescript
public resetSummary(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.contextInput">contextInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContextInput">defaultContextInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumnInput">eventTimeColumnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summaryInput">summaryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.context">context</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContext">defaultContext</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumn">eventTimeColumn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summary">summary</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput">DataDatabricksLakewatchContentLibraryRuleTemplateOutput</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `contextInput`<sup>Optional</sup> <a name="contextInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.contextInput"></a>

```typescript
public readonly contextInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `defaultContextInput`<sup>Optional</sup> <a name="defaultContextInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContextInput"></a>

```typescript
public readonly defaultContextInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `eventTimeColumnInput`<sup>Optional</sup> <a name="eventTimeColumnInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumnInput"></a>

```typescript
public readonly eventTimeColumnInput: string;
```

- *Type:* string

---

##### `summaryInput`<sup>Optional</sup> <a name="summaryInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summaryInput"></a>

```typescript
public readonly summaryInput: string;
```

- *Type:* string

---

##### `context`<sup>Required</sup> <a name="context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.context"></a>

```typescript
public readonly context: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `defaultContext`<sup>Required</sup> <a name="defaultContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContext"></a>

```typescript
public readonly defaultContext: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `eventTimeColumn`<sup>Required</sup> <a name="eventTimeColumn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumn"></a>

```typescript
public readonly eventTimeColumn: string;
```

- *Type:* string

---

##### `summary`<sup>Required</sup> <a name="summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summary"></a>

```typescript
public readonly summary: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateOutput;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput">DataDatabricksLakewatchContentLibraryRuleTemplateOutput</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.annotations">annotations</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.batch">batch</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.catalogName">catalogName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.category">category</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplication">deduplication</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplicationTimeWindow">deduplicationTimeWindow</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.description">description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fidelity">fidelity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.mitre">mitre</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList">DataDatabricksLakewatchContentLibraryRuleTemplateMitreList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.objective">objective</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.output">output</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.references">references</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.runbook">runbook</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schedule">schedule</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schemaName">schemaName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.streaming">streaming</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.suppressUntilTime">suppressUntilTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.tableParameters">tableParameters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap">DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.timerange">timerange</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate">DataDatabricksLakewatchContentLibraryRuleTemplate</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `annotations`<sup>Required</sup> <a name="annotations" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.annotations"></a>

```typescript
public readonly annotations: StringMap;
```

- *Type:* cdktn.StringMap

---

##### `batch`<sup>Required</sup> <a name="batch" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.batch"></a>

```typescript
public readonly batch: DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference</a>

---

##### `catalogName`<sup>Required</sup> <a name="catalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.catalogName"></a>

```typescript
public readonly catalogName: string;
```

- *Type:* string

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.category"></a>

```typescript
public readonly category: string;
```

- *Type:* string

---

##### `deduplication`<sup>Required</sup> <a name="deduplication" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplication"></a>

```typescript
public readonly deduplication: string;
```

- *Type:* string

---

##### `deduplicationTimeWindow`<sup>Required</sup> <a name="deduplicationTimeWindow" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplicationTimeWindow"></a>

```typescript
public readonly deduplicationTimeWindow: string;
```

- *Type:* string

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

---

##### `fidelity`<sup>Required</sup> <a name="fidelity" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fidelity"></a>

```typescript
public readonly fidelity: string;
```

- *Type:* string

---

##### `mitre`<sup>Required</sup> <a name="mitre" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.mitre"></a>

```typescript
public readonly mitre: DataDatabricksLakewatchContentLibraryRuleTemplateMitreList;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList">DataDatabricksLakewatchContentLibraryRuleTemplateMitreList</a>

---

##### `objective`<sup>Required</sup> <a name="objective" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.objective"></a>

```typescript
public readonly objective: string;
```

- *Type:* string

---

##### `output`<sup>Required</sup> <a name="output" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.output"></a>

```typescript
public readonly output: DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference</a>

---

##### `references`<sup>Required</sup> <a name="references" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.references"></a>

```typescript
public readonly references: string[];
```

- *Type:* string[]

---

##### `runbook`<sup>Required</sup> <a name="runbook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.runbook"></a>

```typescript
public readonly runbook: string;
```

- *Type:* string

---

##### `schedule`<sup>Required</sup> <a name="schedule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schedule"></a>

```typescript
public readonly schedule: DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference</a>

---

##### `schemaName`<sup>Required</sup> <a name="schemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schemaName"></a>

```typescript
public readonly schemaName: string;
```

- *Type:* string

---

##### `streaming`<sup>Required</sup> <a name="streaming" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.streaming"></a>

```typescript
public readonly streaming: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference</a>

---

##### `suppressUntilTime`<sup>Required</sup> <a name="suppressUntilTime" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.suppressUntilTime"></a>

```typescript
public readonly suppressUntilTime: string;
```

- *Type:* string

---

##### `tableParameters`<sup>Required</sup> <a name="tableParameters" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.tableParameters"></a>

```typescript
public readonly tableParameters: DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap">DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap</a>

---

##### `timerange`<sup>Required</sup> <a name="timerange" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.timerange"></a>

```typescript
public readonly timerange: DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplate;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate">DataDatabricksLakewatchContentLibraryRuleTemplate</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetAtLeastEvery">resetAtLeastEvery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetCronExpression">resetCronExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAtLeastEvery` <a name="resetAtLeastEvery" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetAtLeastEvery"></a>

```typescript
public resetAtLeastEvery(): void
```

##### `resetCronExpression` <a name="resetCronExpression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetCronExpression"></a>

```typescript
public resetCronExpression(): void
```

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetEnabled"></a>

```typescript
public resetEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEveryInput">atLeastEveryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpressionInput">cronExpressionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEvery">atLeastEvery</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpression">cronExpression</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule">DataDatabricksLakewatchContentLibraryRuleTemplateSchedule</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `atLeastEveryInput`<sup>Optional</sup> <a name="atLeastEveryInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEveryInput"></a>

```typescript
public readonly atLeastEveryInput: string;
```

- *Type:* string

---

##### `cronExpressionInput`<sup>Optional</sup> <a name="cronExpressionInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpressionInput"></a>

```typescript
public readonly cronExpressionInput: string;
```

- *Type:* string

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `atLeastEvery`<sup>Required</sup> <a name="atLeastEvery" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEvery"></a>

```typescript
public readonly atLeastEvery: string;
```

- *Type:* string

---

##### `cronExpression`<sup>Required</sup> <a name="cronExpression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpression"></a>

```typescript
public readonly cronExpression: string;
```

- *Type:* string

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateSchedule;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule">DataDatabricksLakewatchContentLibraryRuleTemplateSchedule</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate">putPredicate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource">putSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPredicate` <a name="putPredicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate"></a>

```typescript
public putPredicate(value: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---

##### `putSource` <a name="putSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource"></a>

```typescript
public putSource(value: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicate">predicate</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.source">source</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicateInput">predicateInput</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.sourceInput">sourceInput</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming">DataDatabricksLakewatchContentLibraryRuleTemplateStreaming</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `predicate`<sup>Required</sup> <a name="predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicate"></a>

```typescript
public readonly predicate: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference</a>

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.source"></a>

```typescript
public readonly source: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference</a>

---

##### `predicateInput`<sup>Optional</sup> <a name="predicateInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicateInput"></a>

```typescript
public readonly predicateInput: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.sourceInput"></a>

```typescript
public readonly sourceInput: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateStreaming;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming">DataDatabricksLakewatchContentLibraryRuleTemplateStreaming</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expressionInput">expressionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expression">expression</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `expressionInput`<sup>Optional</sup> <a name="expressionInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expressionInput"></a>

```typescript
public readonly expressionInput: string;
```

- *Type:* string

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expression"></a>

```typescript
public readonly expression: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.tableInput">tableInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.table">table</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `tableInput`<sup>Optional</sup> <a name="tableInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.tableInput"></a>

```typescript
public readonly tableInput: string;
```

- *Type:* string

---

##### `table`<sup>Required</sup> <a name="table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.table"></a>

```typescript
public readonly table: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get">get</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get"></a>

```typescript
public get(key: string): DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectKey: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.complexObjectKey">complexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectKey`<sup>Required</sup> <a name="complexObjectKey" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.displayName">displayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.parserIds">parserIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters">DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayName`<sup>Required</sup> <a name="displayName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.displayName"></a>

```typescript
public readonly displayName: string;
```

- *Type:* string

---

##### `parserIds`<sup>Required</sup> <a name="parserIds" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.parserIds"></a>

```typescript
public readonly parserIds: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters">DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer"></a>

```typescript
import { dataDatabricksLakewatchContentLibraryRule } from '@cdktn/provider-databricks'

new dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resetExtendLookback">resetExtendLookback</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetExtendLookback` <a name="resetExtendLookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resetExtendLookback"></a>

```typescript
public resetExtendLookback(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookbackInput">extendLookbackInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookback">extendLookback</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange">DataDatabricksLakewatchContentLibraryRuleTemplateTimerange</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `extendLookbackInput`<sup>Optional</sup> <a name="extendLookbackInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookbackInput"></a>

```typescript
public readonly extendLookbackInput: string;
```

- *Type:* string

---

##### `extendLookback`<sup>Required</sup> <a name="extendLookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookback"></a>

```typescript
public readonly extendLookback: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksLakewatchContentLibraryRuleTemplateTimerange;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange">DataDatabricksLakewatchContentLibraryRuleTemplateTimerange</a>

---




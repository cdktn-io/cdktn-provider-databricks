# `dataDatabricksAccountIamIdentityVisibilityFilterV2` Submodule <a name="`dataDatabricksAccountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksAccountIamIdentityVisibilityFilterV2 <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2(scope: Construct, id: string, config: DataDatabricksAccountIamIdentityVisibilityFilterV2Config)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config">DataDatabricksAccountIamIdentityVisibilityFilterV2Config</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config">DataDatabricksAccountIamIdentityVisibilityFilterV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFilterV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksAccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.principalType">principalType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `exact`<sup>Required</sup> <a name="exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.exact"></a>

```typescript
public readonly exact: DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```typescript
public readonly prefix: DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```typescript
public readonly principalType: string;
```

- *Type:* string

---

##### `regex`<sup>Required</sup> <a name="regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.regex"></a>

```typescript
public readonly regex: DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksAccountIamIdentityVisibilityFilterV2Config <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFilterV2Config: dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#name \| DataDatabricksAccountIamIdentityVisibilityFilterV2#name}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#name | DataDatabricksAccountIamIdentityVisibilityFilterV2#name}.

---

### DataDatabricksAccountIamIdentityVisibilityFilterV2Exact <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFilterV2Exact: dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact.property.externalId">externalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#external_id \| DataDatabricksAccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#external_id | DataDatabricksAccountIamIdentityVisibilityFilterV2#external_id}.

---

### DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFilterV2Prefix: dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">displayNamePrefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_prefix \| DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```typescript
public readonly displayNamePrefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_prefix | DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### DataDatabricksAccountIamIdentityVisibilityFilterV2Regex <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFilterV2Regex: dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">displayNameRegex</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_regex \| DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```typescript
public readonly displayNameRegex: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_regex | DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">externalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">externalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact">DataDatabricksAccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `externalIdInput`<sup>Optional</sup> <a name="externalIdInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```typescript
public readonly externalIdInput: string;
```

- *Type:* string

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFilterV2Exact;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact">DataDatabricksAccountIamIdentityVisibilityFilterV2Exact</a>

---


### DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">displayNamePrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">displayNamePrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix">DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayNamePrefixInput`<sup>Optional</sup> <a name="displayNamePrefixInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```typescript
public readonly displayNamePrefixInput: string;
```

- *Type:* string

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```typescript
public readonly displayNamePrefix: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix">DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix</a>

---


### DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">displayNameRegexInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">displayNameRegex</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex">DataDatabricksAccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayNameRegexInput`<sup>Optional</sup> <a name="displayNameRegexInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```typescript
public readonly displayNameRegexInput: string;
```

- *Type:* string

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```typescript
public readonly displayNameRegex: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFilterV2Regex;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex">DataDatabricksAccountIamIdentityVisibilityFilterV2Regex</a>

---




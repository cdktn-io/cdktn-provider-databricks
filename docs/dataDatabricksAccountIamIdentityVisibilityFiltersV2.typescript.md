# `dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule <a name="`dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2 <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2 | databricks_account_iam_identity_visibility_filters_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2(scope: Construct, id: string, config: DataDatabricksAccountIamIdentityVisibilityFiltersV2Config)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config">DataDatabricksAccountIamIdentityVisibilityFiltersV2Config</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config">DataDatabricksAccountIamIdentityVisibilityFiltersV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize">resetPageSize</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetPageSize` <a name="resetPageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize"></a>

```typescript
public resetPageSize(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksAccountIamIdentityVisibilityFiltersV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters">identityVisibilityFilters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput">pageSizeInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput">parentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize">pageSize</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent">parent</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `identityVisibilityFilters`<sup>Required</sup> <a name="identityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters"></a>

```typescript
public readonly identityVisibilityFilters: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a>

---

##### `pageSizeInput`<sup>Optional</sup> <a name="pageSizeInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput"></a>

```typescript
public readonly pageSizeInput: number;
```

- *Type:* number

---

##### `parentInput`<sup>Optional</sup> <a name="parentInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput"></a>

```typescript
public readonly parentInput: string;
```

- *Type:* string

---

##### `pageSize`<sup>Required</sup> <a name="pageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize"></a>

```typescript
public readonly pageSize: number;
```

- *Type:* number

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent"></a>

```typescript
public readonly parent: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2Config <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFiltersV2Config: dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent">parent</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize">pageSize</a></code> | <code>number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent"></a>

```typescript
public readonly parent: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent | DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}.

---

##### `pageSize`<sup>Optional</sup> <a name="pageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize"></a>

```typescript
public readonly pageSize: number;
```

- *Type:* number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size | DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters: dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name | DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact: dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId">externalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}. |

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id | DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix: dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix">displayNamePrefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}. |

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix"></a>

```typescript
public readonly displayNamePrefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

const dataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex: dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex">displayNameRegex</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}. |

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex"></a>

```typescript
public readonly displayNameRegex: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput">externalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId">externalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `externalIdInput`<sup>Optional</sup> <a name="externalIdInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput"></a>

```typescript
public readonly externalIdInput: string;
```

- *Type:* string

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get"></a>

```typescript
public get(index: number): DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>[]

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType">principalType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `exact`<sup>Required</sup> <a name="exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact"></a>

```typescript
public readonly exact: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a>

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix"></a>

```typescript
public readonly prefix: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a>

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType"></a>

```typescript
public readonly principalType: string;
```

- *Type:* string

---

##### `regex`<sup>Required</sup> <a name="regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex"></a>

```typescript
public readonly regex: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput">displayNamePrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix">displayNamePrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayNamePrefixInput`<sup>Optional</sup> <a name="displayNamePrefixInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput"></a>

```typescript
public readonly displayNamePrefixInput: string;
```

- *Type:* string

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix"></a>

```typescript
public readonly displayNamePrefix: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer"></a>

```typescript
import { dataDatabricksAccountIamIdentityVisibilityFiltersV2 } from '@cdktn/provider-databricks'

new dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput">displayNameRegexInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex">displayNameRegex</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayNameRegexInput`<sup>Optional</sup> <a name="displayNameRegexInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput"></a>

```typescript
public readonly displayNameRegexInput: string;
```

- *Type:* string

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex"></a>

```typescript
public readonly displayNameRegex: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a>

---




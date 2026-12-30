# `dataDatabricksZeroOpsAgentNotificationSubscription` Submodule <a name="`dataDatabricksZeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgentNotificationSubscription <a name="DataDatabricksZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription(scope: Construct, id: string, config: DataDatabricksZeroOpsAgentNotificationSubscriptionConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```typescript
public putProviderConfig(value: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```typescript
public resetProviderConfig(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksZeroOpsAgentNotificationSubscription to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.eventSubscriptions">eventSubscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfigInput">providerConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `eventSubscriptions`<sup>Required</sup> <a name="eventSubscriptions" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```typescript
public readonly eventSubscriptions: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```typescript
public readonly providerConfig: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```typescript
public readonly providerConfigInput: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentNotificationSubscriptionConfig <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const dataDatabricksZeroOpsAgentNotificationSubscriptionConfig: dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#name \| DataDatabricksZeroOpsAgentNotificationSubscription#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config \| DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#name | DataDatabricksZeroOpsAgentNotificationSubscription#name}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```typescript
public readonly providerConfig: DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config | DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions: dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">eventType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type \| DataDatabricksZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">receivers</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers \| DataDatabricksZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `eventType`<sup>Required</sup> <a name="eventType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```typescript
public readonly eventType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type | DataDatabricksZeroOpsAgentNotificationSubscription#event_type}.

---

##### `receivers`<sup>Required</sup> <a name="receivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```typescript
public readonly receivers: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers | DataDatabricksZeroOpsAgentNotificationSubscription#receivers}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const dataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers: dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">destinationId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id \| DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `destinationId`<sup>Optional</sup> <a name="destinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```typescript
public readonly destinationId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id | DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const dataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig: dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">workspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id \| DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```typescript
public readonly workspaceId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id | DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```typescript
public get(index: number): DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers">putReceivers</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putReceivers` <a name="putReceivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```typescript
public putReceivers(value: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">receivers</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">eventTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">receiversInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">eventType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `receivers`<sup>Required</sup> <a name="receivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```typescript
public readonly receivers: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `eventTypeInput`<sup>Optional</sup> <a name="eventTypeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```typescript
public readonly eventTypeInput: string;
```

- *Type:* string

---

##### `receiversInput`<sup>Optional</sup> <a name="receiversInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```typescript
public readonly receiversInput: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---

##### `eventType`<sup>Required</sup> <a name="eventType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```typescript
public readonly eventType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```typescript
public get(index: number): DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId">resetDestinationId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDestinationId` <a name="resetDestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```typescript
public resetDestinationId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">destinationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">destinationId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `destinationIdInput`<sup>Optional</sup> <a name="destinationIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```typescript
public readonly destinationIdInput: string;
```

- *Type:* string

---

##### `destinationId`<sup>Required</sup> <a name="destinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```typescript
public readonly destinationId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers;
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```typescript
import { dataDatabricksZeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```typescript
public resetWorkspaceId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```typescript
public readonly workspaceIdInput: string;
```

- *Type:* string

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```typescript
public readonly workspaceId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---




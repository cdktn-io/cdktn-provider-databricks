# `accountIamIdentityVisibilityFilterV2` Submodule <a name="`accountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AccountIamIdentityVisibilityFilterV2 <a name="AccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2(scope: Construct, id: string, config: AccountIamIdentityVisibilityFilterV2Config)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config">AccountIamIdentityVisibilityFilterV2Config</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config">AccountIamIdentityVisibilityFilterV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact">putExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix">putPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex">putRegex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact">resetExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId">resetIdentityVisibilityFilterId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix">resetPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex">resetRegex</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putExact` <a name="putExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact"></a>

```typescript
public putExact(value: AccountIamIdentityVisibilityFilterV2Exact): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `putPrefix` <a name="putPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix"></a>

```typescript
public putPrefix(value: AccountIamIdentityVisibilityFilterV2Prefix): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `putRegex` <a name="putRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex"></a>

```typescript
public putRegex(value: AccountIamIdentityVisibilityFilterV2Regex): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `resetExact` <a name="resetExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact"></a>

```typescript
public resetExact(): void
```

##### `resetIdentityVisibilityFilterId` <a name="resetIdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId"></a>

```typescript
public resetIdentityVisibilityFilterId(): void
```

##### `resetPrefix` <a name="resetPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix"></a>

```typescript
public resetPrefix(): void
```

##### `resetRegex` <a name="resetRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex"></a>

```typescript
public resetRegex(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AccountIamIdentityVisibilityFilterV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput">exactInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput">identityVisibilityFilterIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput">parentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput">prefixInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput">principalTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput">regexInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId">identityVisibilityFilterId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent">parent</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType">principalType</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `exact`<sup>Required</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact"></a>

```typescript
public readonly exact: AccountIamIdentityVisibilityFilterV2ExactOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```typescript
public readonly prefix: AccountIamIdentityVisibilityFilterV2PrefixOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `regex`<sup>Required</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex"></a>

```typescript
public readonly regex: AccountIamIdentityVisibilityFilterV2RegexOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `exactInput`<sup>Optional</sup> <a name="exactInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput"></a>

```typescript
public readonly exactInput: IResolvable | AccountIamIdentityVisibilityFilterV2Exact;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `identityVisibilityFilterIdInput`<sup>Optional</sup> <a name="identityVisibilityFilterIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput"></a>

```typescript
public readonly identityVisibilityFilterIdInput: string;
```

- *Type:* string

---

##### `parentInput`<sup>Optional</sup> <a name="parentInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput"></a>

```typescript
public readonly parentInput: string;
```

- *Type:* string

---

##### `prefixInput`<sup>Optional</sup> <a name="prefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput"></a>

```typescript
public readonly prefixInput: IResolvable | AccountIamIdentityVisibilityFilterV2Prefix;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `principalTypeInput`<sup>Optional</sup> <a name="principalTypeInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput"></a>

```typescript
public readonly principalTypeInput: string;
```

- *Type:* string

---

##### `regexInput`<sup>Optional</sup> <a name="regexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput"></a>

```typescript
public readonly regexInput: IResolvable | AccountIamIdentityVisibilityFilterV2Regex;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `identityVisibilityFilterId`<sup>Required</sup> <a name="identityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId"></a>

```typescript
public readonly identityVisibilityFilterId: string;
```

- *Type:* string

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent"></a>

```typescript
public readonly parent: string;
```

- *Type:* string

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```typescript
public readonly principalType: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AccountIamIdentityVisibilityFilterV2Config <a name="AccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const accountIamIdentityVisibilityFilterV2Config: accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent">parent</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType">principalType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact">exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId">identityVisibilityFilterId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix">prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex">regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent"></a>

```typescript
public readonly parent: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `principalType`<sup>Required</sup> <a name="principalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType"></a>

```typescript
public readonly principalType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `exact`<sup>Optional</sup> <a name="exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact"></a>

```typescript
public readonly exact: AccountIamIdentityVisibilityFilterV2Exact;
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `identityVisibilityFilterId`<sup>Optional</sup> <a name="identityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId"></a>

```typescript
public readonly identityVisibilityFilterId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id | AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix"></a>

```typescript
public readonly prefix: AccountIamIdentityVisibilityFilterV2Prefix;
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix | AccountIamIdentityVisibilityFilterV2#prefix}.

---

##### `regex`<sup>Optional</sup> <a name="regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex"></a>

```typescript
public readonly regex: AccountIamIdentityVisibilityFilterV2Regex;
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#regex | AccountIamIdentityVisibilityFilterV2#regex}.

---

### AccountIamIdentityVisibilityFilterV2Exact <a name="AccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const accountIamIdentityVisibilityFilterV2Exact: accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId">externalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id \| AccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id | AccountIamIdentityVisibilityFilterV2#external_id}.

---

### AccountIamIdentityVisibilityFilterV2Prefix <a name="AccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const accountIamIdentityVisibilityFilterV2Prefix: accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">displayNamePrefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix \| AccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```typescript
public readonly displayNamePrefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix | AccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### AccountIamIdentityVisibilityFilterV2Regex <a name="AccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

const accountIamIdentityVisibilityFilterV2Regex: accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">displayNameRegex</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex \| AccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```typescript
public readonly displayNameRegex: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex | AccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### AccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="AccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">externalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">externalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `externalIdInput`<sup>Optional</sup> <a name="externalIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```typescript
public readonly externalIdInput: string;
```

- *Type:* string

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AccountIamIdentityVisibilityFilterV2Exact;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---


### AccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="AccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">displayNamePrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">displayNamePrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayNamePrefixInput`<sup>Optional</sup> <a name="displayNamePrefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```typescript
public readonly displayNamePrefixInput: string;
```

- *Type:* string

---

##### `displayNamePrefix`<sup>Required</sup> <a name="displayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```typescript
public readonly displayNamePrefix: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AccountIamIdentityVisibilityFilterV2Prefix;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---


### AccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="AccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```typescript
import { accountIamIdentityVisibilityFilterV2 } from '@cdktn/provider-databricks'

new accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">displayNameRegexInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">displayNameRegex</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayNameRegexInput`<sup>Optional</sup> <a name="displayNameRegexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```typescript
public readonly displayNameRegexInput: string;
```

- *Type:* string

---

##### `displayNameRegex`<sup>Required</sup> <a name="displayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```typescript
public readonly displayNameRegex: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AccountIamIdentityVisibilityFilterV2Regex;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---




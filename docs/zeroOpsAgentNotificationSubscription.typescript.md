# `zeroOpsAgentNotificationSubscription` Submodule <a name="`zeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ZeroOpsAgentNotificationSubscription <a name="ZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription(scope: Construct, id: string, config: ZeroOpsAgentNotificationSubscriptionConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig">ZeroOpsAgentNotificationSubscriptionConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig">ZeroOpsAgentNotificationSubscriptionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions">putEventSubscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig">putProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions">resetEventSubscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig">resetProviderConfig</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putEventSubscriptions` <a name="putEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions"></a>

```typescript
public putEventSubscriptions(value: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptions[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---

##### `putProviderConfig` <a name="putProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```typescript
public putProviderConfig(value: ZeroOpsAgentNotificationSubscriptionProviderConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `resetEventSubscriptions` <a name="resetEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions"></a>

```typescript
public resetEventSubscriptions(): void
```

##### `resetProviderConfig` <a name="resetProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```typescript
public resetProviderConfig(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the ZeroOpsAgentNotificationSubscription to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing ZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the ZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions">eventSubscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput">eventSubscriptionsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput">parentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput">providerConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent">parent</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `eventSubscriptions`<sup>Required</sup> <a name="eventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```typescript
public readonly eventSubscriptions: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList;
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `providerConfig`<sup>Required</sup> <a name="providerConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```typescript
public readonly providerConfig: ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `eventSubscriptionsInput`<sup>Optional</sup> <a name="eventSubscriptionsInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput"></a>

```typescript
public readonly eventSubscriptionsInput: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptions[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---

##### `parentInput`<sup>Optional</sup> <a name="parentInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput"></a>

```typescript
public readonly parentInput: string;
```

- *Type:* string

---

##### `providerConfigInput`<sup>Optional</sup> <a name="providerConfigInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```typescript
public readonly providerConfigInput: IResolvable | ZeroOpsAgentNotificationSubscriptionProviderConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent"></a>

```typescript
public readonly parent: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### ZeroOpsAgentNotificationSubscriptionConfig <a name="ZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const zeroOpsAgentNotificationSubscriptionConfig: zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent">parent</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent \| ZeroOpsAgentNotificationSubscription#parent}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions">eventSubscriptions</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions \| ZeroOpsAgentNotificationSubscription#event_subscriptions}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">providerConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config \| ZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `parent`<sup>Required</sup> <a name="parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent"></a>

```typescript
public readonly parent: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent | ZeroOpsAgentNotificationSubscription#parent}.

---

##### `eventSubscriptions`<sup>Optional</sup> <a name="eventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions"></a>

```typescript
public readonly eventSubscriptions: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptions[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions | ZeroOpsAgentNotificationSubscription#event_subscriptions}.

---

##### `providerConfig`<sup>Optional</sup> <a name="providerConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```typescript
public readonly providerConfig: ZeroOpsAgentNotificationSubscriptionProviderConfig;
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config | ZeroOpsAgentNotificationSubscription#provider_config}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const zeroOpsAgentNotificationSubscriptionEventSubscriptions: zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">eventType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_type \| ZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">receivers</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#receivers \| ZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `eventType`<sup>Required</sup> <a name="eventType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```typescript
public readonly eventType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_type | ZeroOpsAgentNotificationSubscription#event_type}.

---

##### `receivers`<sup>Required</sup> <a name="receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```typescript
public readonly receivers: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#receivers | ZeroOpsAgentNotificationSubscription#receivers}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const zeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers: zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">destinationId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#destination_id \| ZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `destinationId`<sup>Optional</sup> <a name="destinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```typescript
public readonly destinationId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#destination_id | ZeroOpsAgentNotificationSubscription#destination_id}.

---

### ZeroOpsAgentNotificationSubscriptionProviderConfig <a name="ZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

const zeroOpsAgentNotificationSubscriptionProviderConfig: zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">workspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id \| ZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `workspaceId`<sup>Optional</sup> <a name="workspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```typescript
public readonly workspaceId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id | ZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```typescript
public get(index: number): ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptions[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers">putReceivers</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putReceivers` <a name="putReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```typescript
public putReceivers(value: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">receivers</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">eventTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">receiversInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">eventType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `receivers`<sup>Required</sup> <a name="receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```typescript
public readonly receivers: ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList;
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `eventTypeInput`<sup>Optional</sup> <a name="eventTypeInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```typescript
public readonly eventTypeInput: string;
```

- *Type:* string

---

##### `receiversInput`<sup>Optional</sup> <a name="receiversInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```typescript
public readonly receiversInput: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---

##### `eventType`<sup>Required</sup> <a name="eventType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```typescript
public readonly eventType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```typescript
public get(index: number): ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId">resetDestinationId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDestinationId` <a name="resetDestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```typescript
public resetDestinationId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">destinationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">destinationId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `destinationIdInput`<sup>Optional</sup> <a name="destinationIdInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```typescript
public readonly destinationIdInput: string;
```

- *Type:* string

---

##### `destinationId`<sup>Required</sup> <a name="destinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```typescript
public readonly destinationId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>

---


### ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```typescript
import { zeroOpsAgentNotificationSubscription } from '@cdktn/provider-databricks'

new zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId">resetWorkspaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetWorkspaceId` <a name="resetWorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```typescript
public resetWorkspaceId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">workspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">workspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `workspaceIdInput`<sup>Optional</sup> <a name="workspaceIdInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```typescript
public readonly workspaceIdInput: string;
```

- *Type:* string

---

##### `workspaceId`<sup>Required</sup> <a name="workspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```typescript
public readonly workspaceId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ZeroOpsAgentNotificationSubscriptionProviderConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---




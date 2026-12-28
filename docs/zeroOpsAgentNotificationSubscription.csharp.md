# `zeroOpsAgentNotificationSubscription` Submodule <a name="`zeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ZeroOpsAgentNotificationSubscription <a name="ZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscription(Construct Scope, string Id, ZeroOpsAgentNotificationSubscriptionConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig">ZeroOpsAgentNotificationSubscriptionConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig">ZeroOpsAgentNotificationSubscriptionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions">PutEventSubscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions">ResetEventSubscriptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutEventSubscriptions` <a name="PutEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions"></a>

```csharp
private void PutEventSubscriptions(IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putEventSubscriptions.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```csharp
private void PutProviderConfig(ZeroOpsAgentNotificationSubscriptionProviderConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `ResetEventSubscriptions` <a name="ResetEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetEventSubscriptions"></a>

```csharp
private void ResetEventSubscriptions()
```

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```csharp
private void ResetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

ZeroOpsAgentNotificationSubscription.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

ZeroOpsAgentNotificationSubscription.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

ZeroOpsAgentNotificationSubscription.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

ZeroOpsAgentNotificationSubscription.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a ZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the ZeroOpsAgentNotificationSubscription to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing ZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the ZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions">EventSubscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput">EventSubscriptionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput">ParentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput">ProviderConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent">Parent</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `EventSubscriptions`<sup>Required</sup> <a name="EventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```csharp
public ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList EventSubscriptions { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```csharp
public ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference ProviderConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `EventSubscriptionsInput`<sup>Optional</sup> <a name="EventSubscriptionsInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.eventSubscriptionsInput"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] EventSubscriptionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---

##### `ParentInput`<sup>Optional</sup> <a name="ParentInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parentInput"></a>

```csharp
public string ParentInput { get; }
```

- *Type:* string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionProviderConfig ProviderConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.parent"></a>

```csharp
public string Parent { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### ZeroOpsAgentNotificationSubscriptionConfig <a name="ZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Parent,
    IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] EventSubscriptions = null,
    ZeroOpsAgentNotificationSubscriptionProviderConfig ProviderConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent">Parent</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent \| ZeroOpsAgentNotificationSubscription#parent}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions">EventSubscriptions</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions \| ZeroOpsAgentNotificationSubscription#event_subscriptions}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config \| ZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.parent"></a>

```csharp
public string Parent { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#parent | ZeroOpsAgentNotificationSubscription#parent}.

---

##### `EventSubscriptions`<sup>Optional</sup> <a name="EventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.eventSubscriptions"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] EventSubscriptions { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_subscriptions | ZeroOpsAgentNotificationSubscription#event_subscriptions}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```csharp
public ZeroOpsAgentNotificationSubscriptionProviderConfig ProviderConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#provider_config | ZeroOpsAgentNotificationSubscription#provider_config}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionEventSubscriptions {
    string EventType,
    IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] Receivers
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">EventType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_type \| ZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">Receivers</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#receivers \| ZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```csharp
public string EventType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#event_type | ZeroOpsAgentNotificationSubscription#event_type}.

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] Receivers { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#receivers | ZeroOpsAgentNotificationSubscription#receivers}.

---

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers {
    string DestinationId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">DestinationId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#destination_id \| ZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `DestinationId`<sup>Optional</sup> <a name="DestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```csharp
public string DestinationId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#destination_id | ZeroOpsAgentNotificationSubscription#destination_id}.

---

### ZeroOpsAgentNotificationSubscriptionProviderConfig <a name="ZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionProviderConfig {
    string WorkspaceId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id \| ZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/zero_ops_agent_notification_subscription#workspace_id | ZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```csharp
private ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptions[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers">PutReceivers</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutReceivers` <a name="PutReceivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```csharp
private void PutReceivers(IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">Receivers</a></code> | <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">EventTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">ReceiversInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">EventType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```csharp
public ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList Receivers { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `EventTypeInput`<sup>Optional</sup> <a name="EventTypeInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```csharp
public string EventTypeInput { get; }
```

- *Type:* string

---

##### `ReceiversInput`<sup>Optional</sup> <a name="ReceiversInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] ReceiversInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```csharp
public string EventType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptions InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptions">ZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```csharp
private ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


### ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId">ResetDestinationId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDestinationId` <a name="ResetDestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```csharp
private void ResetDestinationId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">DestinationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">DestinationId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DestinationIdInput`<sup>Optional</sup> <a name="DestinationIdInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```csharp
public string DestinationIdInput { get; }
```

- *Type:* string

---

##### `DestinationId`<sup>Required</sup> <a name="DestinationId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```csharp
public string DestinationId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">ZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>

---


### ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```csharp
private void ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```csharp
public string WorkspaceIdInput { get; }
```

- *Type:* string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|ZeroOpsAgentNotificationSubscriptionProviderConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.zeroOpsAgentNotificationSubscription.ZeroOpsAgentNotificationSubscriptionProviderConfig">ZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---




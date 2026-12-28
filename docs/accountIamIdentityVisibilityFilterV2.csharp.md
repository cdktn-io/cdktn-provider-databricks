# `accountIamIdentityVisibilityFilterV2` Submodule <a name="`accountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AccountIamIdentityVisibilityFilterV2 <a name="AccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2(Construct Scope, string Id, AccountIamIdentityVisibilityFilterV2Config Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config">AccountIamIdentityVisibilityFilterV2Config</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config">AccountIamIdentityVisibilityFilterV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact">PutExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix">PutPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex">PutRegex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact">ResetExact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId">ResetIdentityVisibilityFilterId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix">ResetPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex">ResetRegex</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutExact` <a name="PutExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact"></a>

```csharp
private void PutExact(AccountIamIdentityVisibilityFilterV2Exact Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putExact.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `PutPrefix` <a name="PutPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix"></a>

```csharp
private void PutPrefix(AccountIamIdentityVisibilityFilterV2Prefix Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putPrefix.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `PutRegex` <a name="PutRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex"></a>

```csharp
private void PutRegex(AccountIamIdentityVisibilityFilterV2Regex Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.putRegex.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `ResetExact` <a name="ResetExact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetExact"></a>

```csharp
private void ResetExact()
```

##### `ResetIdentityVisibilityFilterId` <a name="ResetIdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetIdentityVisibilityFilterId"></a>

```csharp
private void ResetIdentityVisibilityFilterId()
```

##### `ResetPrefix` <a name="ResetPrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetPrefix"></a>

```csharp
private void ResetPrefix()
```

##### `ResetRegex` <a name="ResetRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.resetRegex"></a>

```csharp
private void ResetRegex()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

AccountIamIdentityVisibilityFilterV2.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

AccountIamIdentityVisibilityFilterV2.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

AccountIamIdentityVisibilityFilterV2.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

AccountIamIdentityVisibilityFilterV2.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a AccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AccountIamIdentityVisibilityFilterV2 to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the AccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput">ExactInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput">IdentityVisibilityFilterIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput">ParentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput">PrefixInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput">PrincipalTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput">RegexInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId">IdentityVisibilityFilterId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent">Parent</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType">PrincipalType</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Exact`<sup>Required</sup> <a name="Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exact"></a>

```csharp
public AccountIamIdentityVisibilityFilterV2ExactOutputReference Exact { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference">AccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Prefix`<sup>Required</sup> <a name="Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```csharp
public AccountIamIdentityVisibilityFilterV2PrefixOutputReference Prefix { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference">AccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `Regex`<sup>Required</sup> <a name="Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regex"></a>

```csharp
public AccountIamIdentityVisibilityFilterV2RegexOutputReference Regex { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference">AccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `ExactInput`<sup>Optional</sup> <a name="ExactInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.exactInput"></a>

```csharp
public IResolvable|AccountIamIdentityVisibilityFilterV2Exact ExactInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---

##### `IdentityVisibilityFilterIdInput`<sup>Optional</sup> <a name="IdentityVisibilityFilterIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterIdInput"></a>

```csharp
public string IdentityVisibilityFilterIdInput { get; }
```

- *Type:* string

---

##### `ParentInput`<sup>Optional</sup> <a name="ParentInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parentInput"></a>

```csharp
public string ParentInput { get; }
```

- *Type:* string

---

##### `PrefixInput`<sup>Optional</sup> <a name="PrefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.prefixInput"></a>

```csharp
public IResolvable|AccountIamIdentityVisibilityFilterV2Prefix PrefixInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---

##### `PrincipalTypeInput`<sup>Optional</sup> <a name="PrincipalTypeInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalTypeInput"></a>

```csharp
public string PrincipalTypeInput { get; }
```

- *Type:* string

---

##### `RegexInput`<sup>Optional</sup> <a name="RegexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.regexInput"></a>

```csharp
public IResolvable|AccountIamIdentityVisibilityFilterV2Regex RegexInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---

##### `IdentityVisibilityFilterId`<sup>Required</sup> <a name="IdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.identityVisibilityFilterId"></a>

```csharp
public string IdentityVisibilityFilterId { get; }
```

- *Type:* string

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.parent"></a>

```csharp
public string Parent { get; }
```

- *Type:* string

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```csharp
public string PrincipalType { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AccountIamIdentityVisibilityFilterV2Config <a name="AccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2Config {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Parent,
    string PrincipalType,
    AccountIamIdentityVisibilityFilterV2Exact Exact = null,
    string IdentityVisibilityFilterId = null,
    AccountIamIdentityVisibilityFilterV2Prefix Prefix = null,
    AccountIamIdentityVisibilityFilterV2Regex Regex = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent">Parent</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#parent \| AccountIamIdentityVisibilityFilterV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType">PrincipalType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type \| AccountIamIdentityVisibilityFilterV2#principal_type}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#exact \| AccountIamIdentityVisibilityFilterV2#exact}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId">IdentityVisibilityFilterId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id \| AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix \| AccountIamIdentityVisibilityFilterV2#prefix}. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#regex \| AccountIamIdentityVisibilityFilterV2#regex}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.parent"></a>

```csharp
public string Parent { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#parent | AccountIamIdentityVisibilityFilterV2#parent}.

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.principalType"></a>

```csharp
public string PrincipalType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#principal_type | AccountIamIdentityVisibilityFilterV2#principal_type}.

---

##### `Exact`<sup>Optional</sup> <a name="Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.exact"></a>

```csharp
public AccountIamIdentityVisibilityFilterV2Exact Exact { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#exact | AccountIamIdentityVisibilityFilterV2#exact}.

---

##### `IdentityVisibilityFilterId`<sup>Optional</sup> <a name="IdentityVisibilityFilterId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.identityVisibilityFilterId"></a>

```csharp
public string IdentityVisibilityFilterId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#identity_visibility_filter_id | AccountIamIdentityVisibilityFilterV2#identity_visibility_filter_id}.

---

##### `Prefix`<sup>Optional</sup> <a name="Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.prefix"></a>

```csharp
public AccountIamIdentityVisibilityFilterV2Prefix Prefix { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#prefix | AccountIamIdentityVisibilityFilterV2#prefix}.

---

##### `Regex`<sup>Optional</sup> <a name="Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Config.property.regex"></a>

```csharp
public AccountIamIdentityVisibilityFilterV2Regex Regex { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#regex | AccountIamIdentityVisibilityFilterV2#regex}.

---

### AccountIamIdentityVisibilityFilterV2Exact <a name="AccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2Exact {
    string ExternalId
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId">ExternalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id \| AccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```csharp
public string ExternalId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#external_id | AccountIamIdentityVisibilityFilterV2#external_id}.

---

### AccountIamIdentityVisibilityFilterV2Prefix <a name="AccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2Prefix {
    string DisplayNamePrefix
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix \| AccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```csharp
public string DisplayNamePrefix { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_prefix | AccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### AccountIamIdentityVisibilityFilterV2Regex <a name="AccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2Regex {
    string DisplayNameRegex
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">DisplayNameRegex</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex \| AccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```csharp
public string DisplayNameRegex { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/resources/account_iam_identity_visibility_filter_v2#display_name_regex | AccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### AccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="AccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2ExactOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">ExternalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```csharp
public string ExternalIdInput { get; }
```

- *Type:* string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```csharp
public string ExternalId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```csharp
public IResolvable|AccountIamIdentityVisibilityFilterV2Exact InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Exact">AccountIamIdentityVisibilityFilterV2Exact</a>

---


### AccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="AccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2PrefixOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">DisplayNamePrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DisplayNamePrefixInput`<sup>Optional</sup> <a name="DisplayNamePrefixInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```csharp
public string DisplayNamePrefixInput { get; }
```

- *Type:* string

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```csharp
public string DisplayNamePrefix { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```csharp
public IResolvable|AccountIamIdentityVisibilityFilterV2Prefix InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Prefix">AccountIamIdentityVisibilityFilterV2Prefix</a>

---


### AccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="AccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new AccountIamIdentityVisibilityFilterV2RegexOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">DisplayNameRegexInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">DisplayNameRegex</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DisplayNameRegexInput`<sup>Optional</sup> <a name="DisplayNameRegexInput" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```csharp
public string DisplayNameRegexInput { get; }
```

- *Type:* string

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```csharp
public string DisplayNameRegex { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```csharp
public IResolvable|AccountIamIdentityVisibilityFilterV2Regex InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.accountIamIdentityVisibilityFilterV2.AccountIamIdentityVisibilityFilterV2Regex">AccountIamIdentityVisibilityFilterV2Regex</a>

---




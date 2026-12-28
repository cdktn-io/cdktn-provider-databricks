# `dataDatabricksZeroOpsAgentNotificationSubscription` Submodule <a name="`dataDatabricksZeroOpsAgentNotificationSubscription` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgentNotificationSubscription <a name="DataDatabricksZeroOpsAgentNotificationSubscription" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription | databricks_zero_ops_agent_notification_subscription}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscription(Construct Scope, string Id, DataDatabricksZeroOpsAgentNotificationSubscriptionConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig"></a>

```csharp
private void PutProviderConfig(DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.resetProviderConfig"></a>

```csharp
private void ResetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgentNotificationSubscription.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgentNotificationSubscription.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgentNotificationSubscription.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgentNotificationSubscription.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgentNotificationSubscription resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksZeroOpsAgentNotificationSubscription to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksZeroOpsAgentNotificationSubscription that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgentNotificationSubscription to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.eventSubscriptions">EventSubscriptions</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfigInput">ProviderConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `EventSubscriptions`<sup>Required</sup> <a name="EventSubscriptions" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.eventSubscriptions"></a>

```csharp
public DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList EventSubscriptions { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList</a>

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfig"></a>

```csharp
public DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference ProviderConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.providerConfigInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig ProviderConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscription.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentNotificationSubscriptionConfig <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig ProviderConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#name \| DataDatabricksZeroOpsAgentNotificationSubscription#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config \| DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#name | DataDatabricksZeroOpsAgentNotificationSubscription#name}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionConfig.property.providerConfig"></a>

```csharp
public DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig ProviderConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#provider_config | DataDatabricksZeroOpsAgentNotificationSubscription#provider_config}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions {
    string EventType,
    IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] Receivers
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType">EventType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type \| DataDatabricksZeroOpsAgentNotificationSubscription#event_type}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers">Receivers</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers \| DataDatabricksZeroOpsAgentNotificationSubscription#receivers}. |

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.eventType"></a>

```csharp
public string EventType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#event_type | DataDatabricksZeroOpsAgentNotificationSubscription#event_type}.

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions.property.receivers"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] Receivers { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#receivers | DataDatabricksZeroOpsAgentNotificationSubscription#receivers}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers {
    string DestinationId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId">DestinationId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id \| DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}. |

---

##### `DestinationId`<sup>Optional</sup> <a name="DestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers.property.destinationId"></a>

```csharp
public string DestinationId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#destination_id | DataDatabricksZeroOpsAgentNotificationSubscription#destination_id}.

---

### DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig {
    string WorkspaceId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id \| DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.149.0/docs/data-sources/zero_ops_agent_notification_subscription#workspace_id | DataDatabricksZeroOpsAgentNotificationSubscription#workspace_id}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get"></a>

```csharp
private DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>[]

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers">PutReceivers</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutReceivers` <a name="PutReceivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers"></a>

```csharp
private void PutReceivers(IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.putReceivers.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers">Receivers</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput">EventTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput">ReceiversInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType">EventType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Receivers`<sup>Required</sup> <a name="Receivers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receivers"></a>

```csharp
public DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList Receivers { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList</a>

---

##### `EventTypeInput`<sup>Optional</sup> <a name="EventTypeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventTypeInput"></a>

```csharp
public string EventTypeInput { get; }
```

- *Type:* string

---

##### `ReceiversInput`<sup>Optional</sup> <a name="ReceiversInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.receiversInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] ReceiversInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---

##### `EventType`<sup>Required</sup> <a name="EventType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.eventType"></a>

```csharp
public string EventType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptions</a>

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get"></a>

```csharp
private DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>[]

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId">ResetDestinationId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDestinationId` <a name="ResetDestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.resetDestinationId"></a>

```csharp
private void ResetDestinationId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput">DestinationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId">DestinationId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DestinationIdInput`<sup>Optional</sup> <a name="DestinationIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationIdInput"></a>

```csharp
public string DestinationIdInput { get; }
```

- *Type:* string

---

##### `DestinationId`<sup>Required</sup> <a name="DestinationId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.destinationId"></a>

```csharp
public string DestinationId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceiversOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers">DataDatabricksZeroOpsAgentNotificationSubscriptionEventSubscriptionsReceivers</a>

---


### DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.resetWorkspaceId"></a>

```csharp
private void ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceIdInput"></a>

```csharp
public string WorkspaceIdInput { get; }
```

- *Type:* string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgentNotificationSubscription.DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig">DataDatabricksZeroOpsAgentNotificationSubscriptionProviderConfig</a>

---




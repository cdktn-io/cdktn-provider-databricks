# `dataDatabricksZeroOpsAgents` Submodule <a name="`dataDatabricksZeroOpsAgents` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgents <a name="DataDatabricksZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents | databricks_zero_ops_agents}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgents(Construct Scope, string Id, DataDatabricksZeroOpsAgentsConfig Config = null);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig">DataDatabricksZeroOpsAgentsConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Optional</sup> <a name="Config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig">DataDatabricksZeroOpsAgentsConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize">ResetPageSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig"></a>

```csharp
private void PutProviderConfig(DataDatabricksZeroOpsAgentsProviderConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---

##### `ResetPageSize` <a name="ResetPageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize"></a>

```csharp
private void ResetPageSize()
```

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig"></a>

```csharp
private void ResetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgents.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgents.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgents.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksZeroOpsAgents.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksZeroOpsAgents to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksZeroOpsAgents that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgents to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents">ZeroOpsAgents</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput">PageSizeInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput">ProviderConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize">PageSize</a></code> | <code>double</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig"></a>

```csharp
public DataDatabricksZeroOpsAgentsProviderConfigOutputReference ProviderConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `ZeroOpsAgents`<sup>Required</sup> <a name="ZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsList ZeroOpsAgents { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a>

---

##### `PageSizeInput`<sup>Optional</sup> <a name="PageSizeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput"></a>

```csharp
public double PageSizeInput { get; }
```

- *Type:* double

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsProviderConfig ProviderConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---

##### `PageSize`<sup>Required</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize"></a>

```csharp
public double PageSize { get; }
```

- *Type:* double

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentsConfig <a name="DataDatabricksZeroOpsAgentsConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    double PageSize = null,
    DataDatabricksZeroOpsAgentsProviderConfig ProviderConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize">PageSize</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#page_size \| DataDatabricksZeroOpsAgents#page_size}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `PageSize`<sup>Optional</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize"></a>

```csharp
public double PageSize { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#page_size | DataDatabricksZeroOpsAgents#page_size}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig"></a>

```csharp
public DataDatabricksZeroOpsAgentsProviderConfig ProviderConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsProviderConfig {
    string WorkspaceId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgents <a name="DataDatabricksZeroOpsAgentsZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgents {
    string Name,
    DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig ProviderConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#name \| DataDatabricksZeroOpsAgents#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#name | DataDatabricksZeroOpsAgents#name}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig ProviderConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance {
    string Mode = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode">Mode</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#mode \| DataDatabricksZeroOpsAgents#mode}. |

---

##### `Mode`<sup>Optional</sup> <a name="Mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode"></a>

```csharp
public string Mode { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#mode | DataDatabricksZeroOpsAgents#mode}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig {
    string WorkspaceId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs {
    string ServicePrincipalName = null,
    string UserName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName">UserName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName"></a>

```csharp
public string ServicePrincipalName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName"></a>

```csharp
public string UserName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScope <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScope {
    IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude[] Exclude = null,
    IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude[] Include = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude">Exclude</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#exclude \| DataDatabricksZeroOpsAgents#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include">Include</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#include \| DataDatabricksZeroOpsAgents#include}. |

---

##### `Exclude`<sup>Optional</sup> <a name="Exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude[] Exclude { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#exclude | DataDatabricksZeroOpsAgents#exclude}.

---

##### `Include`<sup>Optional</sup> <a name="Include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude[] Include { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#include | DataDatabricksZeroOpsAgents#include}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude {
    string JobId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId">JobId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |

---

##### `JobId`<sup>Optional</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId"></a>

```csharp
public string JobId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude {
    DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible AllAccessible = null,
    string JobId = null,
    DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner Owner = null,
    DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs RunAs = null,
    string Schema = null,
    DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag Tag = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible">AllAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#all_accessible \| DataDatabricksZeroOpsAgents#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId">JobId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner">Owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#owner \| DataDatabricksZeroOpsAgents#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#run_as \| DataDatabricksZeroOpsAgents#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema">Schema</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#schema \| DataDatabricksZeroOpsAgents#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag">Tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#tag \| DataDatabricksZeroOpsAgents#tag}. |

---

##### `AllAccessible`<sup>Optional</sup> <a name="AllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible AllAccessible { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#all_accessible | DataDatabricksZeroOpsAgents#all_accessible}.

---

##### `JobId`<sup>Optional</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId"></a>

```csharp
public string JobId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner Owner { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#owner | DataDatabricksZeroOpsAgents#owner}.

---

##### `RunAs`<sup>Optional</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs RunAs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#run_as | DataDatabricksZeroOpsAgents#run_as}.

---

##### `Schema`<sup>Optional</sup> <a name="Schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema"></a>

```csharp
public string Schema { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#schema | DataDatabricksZeroOpsAgents#schema}.

---

##### `Tag`<sup>Optional</sup> <a name="Tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag Tag { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#tag | DataDatabricksZeroOpsAgents#tag}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible {
    string[] ResourceTypes = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner {
    string[] ResourceTypes = null,
    string ServicePrincipalName = null,
    string UserName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName">UserName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName"></a>

```csharp
public string ServicePrincipalName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName"></a>

```csharp
public string UserName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs {
    string[] ResourceTypes = null,
    string ServicePrincipalName = null,
    string UserName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName">UserName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName"></a>

```csharp
public string ServicePrincipalName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName"></a>

```csharp
public string UserName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag {
    string Key,
    string[] ResourceTypes = null,
    string Value = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#key \| DataDatabricksZeroOpsAgents#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value">Value</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#value \| DataDatabricksZeroOpsAgents#value}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#key | DataDatabricksZeroOpsAgents#key}.

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#value | DataDatabricksZeroOpsAgents#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsProviderConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```csharp
private void ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```csharp
public string WorkspaceIdInput { get; }
```

- *Type:* string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsProviderConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode">ResetMode</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMode` <a name="ResetMode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode"></a>

```csharp
private void ResetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput">ModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode">Mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ModeInput`<sup>Optional</sup> <a name="ModeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput"></a>

```csharp
public string ModeInput { get; }
```

- *Type:* string

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode"></a>

```csharp
public string Mode { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get"></a>

```csharp
private DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgents[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>[]

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig"></a>

```csharp
private void PutProviderConfig(DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig"></a>

```csharp
private void ResetProviderConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance">AutomaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime">CreateTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath">CustomInstructionsPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description">Description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName">DisplayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus">PauseStatus</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope">Scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime">UpdateTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput">ProviderConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AutomaticMaintenance`<sup>Required</sup> <a name="AutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference AutomaticMaintenance { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a>

---

##### `CreateTime`<sup>Required</sup> <a name="CreateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime"></a>

```csharp
public string CreateTime { get; }
```

- *Type:* string

---

##### `CustomInstructionsPath`<sup>Required</sup> <a name="CustomInstructionsPath" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath"></a>

```csharp
public string CustomInstructionsPath { get; }
```

- *Type:* string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description"></a>

```csharp
public string Description { get; }
```

- *Type:* string

---

##### `DisplayName`<sup>Required</sup> <a name="DisplayName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName"></a>

```csharp
public string DisplayName { get; }
```

- *Type:* string

---

##### `PauseStatus`<sup>Required</sup> <a name="PauseStatus" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus"></a>

```csharp
public string PauseStatus { get; }
```

- *Type:* string

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference ProviderConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `RunAs`<sup>Required</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference RunAs { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a>

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference Scope { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a>

---

##### `UpdateTime`<sup>Required</sup> <a name="UpdateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime"></a>

```csharp
public string UpdateTime { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig ProviderConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgents InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```csharp
private void ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```csharp
public string WorkspaceIdInput { get; }
```

- *Type:* string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName">ResetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName">ResetUserName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName"></a>

```csharp
private void ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName"></a>

```csharp
private void ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput">UserNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName">UserName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput"></a>

```csharp
public string ServicePrincipalNameInput { get; }
```

- *Type:* string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput"></a>

```csharp
public string UserNameInput { get; }
```

- *Type:* string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName"></a>

```csharp
public string ServicePrincipalName { get; }
```

- *Type:* string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName"></a>

```csharp
public string UserName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get"></a>

```csharp
private DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId">ResetJobId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetJobId` <a name="ResetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId"></a>

```csharp
private void ResetJobId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput">JobIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId">JobId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `JobIdInput`<sup>Optional</sup> <a name="JobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput"></a>

```csharp
public string JobIdInput { get; }
```

- *Type:* string

---

##### `JobId`<sup>Required</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId"></a>

```csharp
public string JobId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```csharp
private void ResetResourceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```csharp
public string[] ResourceTypesInput { get; }
```

- *Type:* string[]

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get"></a>

```csharp
private DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible">PutAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner">PutOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs">PutRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag">PutTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible">ResetAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId">ResetJobId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner">ResetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs">ResetRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema">ResetSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag">ResetTag</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAllAccessible` <a name="PutAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible"></a>

```csharp
private void PutAllAccessible(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---

##### `PutOwner` <a name="PutOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner"></a>

```csharp
private void PutOwner(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---

##### `PutRunAs` <a name="PutRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs"></a>

```csharp
private void PutRunAs(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---

##### `PutTag` <a name="PutTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag"></a>

```csharp
private void PutTag(DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---

##### `ResetAllAccessible` <a name="ResetAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible"></a>

```csharp
private void ResetAllAccessible()
```

##### `ResetJobId` <a name="ResetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId"></a>

```csharp
private void ResetJobId()
```

##### `ResetOwner` <a name="ResetOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner"></a>

```csharp
private void ResetOwner()
```

##### `ResetRunAs` <a name="ResetRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs"></a>

```csharp
private void ResetRunAs()
```

##### `ResetSchema` <a name="ResetSchema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema"></a>

```csharp
private void ResetSchema()
```

##### `ResetTag` <a name="ResetTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag"></a>

```csharp
private void ResetTag()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible">AllAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner">Owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag">Tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput">AllAccessibleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput">JobIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput">OwnerInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput">RunAsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput">SchemaInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput">TagInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId">JobId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema">Schema</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AllAccessible`<sup>Required</sup> <a name="AllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference AllAccessible { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a>

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference Owner { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a>

---

##### `RunAs`<sup>Required</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference RunAs { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a>

---

##### `Tag`<sup>Required</sup> <a name="Tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference Tag { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a>

---

##### `AllAccessibleInput`<sup>Optional</sup> <a name="AllAccessibleInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible AllAccessibleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---

##### `JobIdInput`<sup>Optional</sup> <a name="JobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput"></a>

```csharp
public string JobIdInput { get; }
```

- *Type:* string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner OwnerInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---

##### `RunAsInput`<sup>Optional</sup> <a name="RunAsInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs RunAsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---

##### `SchemaInput`<sup>Optional</sup> <a name="SchemaInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput"></a>

```csharp
public string SchemaInput { get; }
```

- *Type:* string

---

##### `TagInput`<sup>Optional</sup> <a name="TagInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag TagInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---

##### `JobId`<sup>Required</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId"></a>

```csharp
public string JobId { get; }
```

- *Type:* string

---

##### `Schema`<sup>Required</sup> <a name="Schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema"></a>

```csharp
public string Schema { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName">ResetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName">ResetUserName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```csharp
private void ResetResourceTypes()
```

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```csharp
private void ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName"></a>

```csharp
private void ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput">UserNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName">UserName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```csharp
public string[] ResourceTypesInput { get; }
```

- *Type:* string[]

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```csharp
public string ServicePrincipalNameInput { get; }
```

- *Type:* string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```csharp
public string UserNameInput { get; }
```

- *Type:* string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; }
```

- *Type:* string[]

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```csharp
public string ServicePrincipalName { get; }
```

- *Type:* string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName"></a>

```csharp
public string UserName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName">ResetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName">ResetUserName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```csharp
private void ResetResourceTypes()
```

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```csharp
private void ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName"></a>

```csharp
private void ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput">UserNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName">UserName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```csharp
public string[] ResourceTypesInput { get; }
```

- *Type:* string[]

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```csharp
public string ServicePrincipalNameInput { get; }
```

- *Type:* string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```csharp
public string UserNameInput { get; }
```

- *Type:* string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; }
```

- *Type:* string[]

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```csharp
public string ServicePrincipalName { get; }
```

- *Type:* string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName"></a>

```csharp
public string UserName { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes"></a>

```csharp
private void ResetResourceTypes()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue"></a>

```csharp
private void ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```csharp
public string[] ResourceTypesInput { get; }
```

- *Type:* string[]

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes"></a>

```csharp
public string[] ResourceTypes { get; }
```

- *Type:* string[]

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude">PutExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude">PutInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude">ResetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude">ResetInclude</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutExclude` <a name="PutExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude"></a>

```csharp
private void PutExclude(IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]

---

##### `PutInclude` <a name="PutInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude"></a>

```csharp
private void PutInclude(IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]

---

##### `ResetExclude` <a name="ResetExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude"></a>

```csharp
private void ResetExclude()
```

##### `ResetInclude` <a name="ResetInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude"></a>

```csharp
private void ResetInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude">Exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include">Include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput">ExcludeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput">IncludeInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Exclude`<sup>Required</sup> <a name="Exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList Exclude { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a>

---

##### `Include`<sup>Required</sup> <a name="Include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList Include { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a>

---

##### `ExcludeInput`<sup>Optional</sup> <a name="ExcludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude[] ExcludeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude</a>[]

---

##### `IncludeInput`<sup>Optional</sup> <a name="IncludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput"></a>

```csharp
public IResolvable|DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude[] IncludeInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude</a>[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksZeroOpsAgentsZeroOpsAgentsScope InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a>

---




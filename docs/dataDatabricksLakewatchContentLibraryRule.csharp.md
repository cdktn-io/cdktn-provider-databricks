# `dataDatabricksLakewatchContentLibraryRule` Submodule <a name="`dataDatabricksLakewatchContentLibraryRule` Submodule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksLakewatchContentLibraryRule <a name="DataDatabricksLakewatchContentLibraryRule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule | databricks_lakewatch_content_library_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRule(Construct Scope, string Id, DataDatabricksLakewatchContentLibraryRuleConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig">DataDatabricksLakewatchContentLibraryRuleConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig">DataDatabricksLakewatchContentLibraryRuleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig"></a>

```csharp
private void PutProviderConfig(DataDatabricksLakewatchContentLibraryRuleProviderConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.resetProviderConfig"></a>

```csharp
private void ResetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRule resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksLakewatchContentLibraryRule.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksLakewatchContentLibraryRule.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksLakewatchContentLibraryRule.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksLakewatchContentLibraryRule.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataDatabricksLakewatchContentLibraryRule resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksLakewatchContentLibraryRule to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksLakewatchContentLibraryRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksLakewatchContentLibraryRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.contentResourceId">ContentResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.displayName">DisplayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTactics">MitreTactics</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniqueIds">MitreTechniqueIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniques">MitreTechniques</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.parserIds">ParserIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference">DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.resource">Resource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.ruleType">RuleType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.severity">Severity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.template">Template</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfigInput">ProviderConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `ContentResourceId`<sup>Required</sup> <a name="ContentResourceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.contentResourceId"></a>

```csharp
public string ContentResourceId { get; }
```

- *Type:* string

---

##### `DisplayName`<sup>Required</sup> <a name="DisplayName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.displayName"></a>

```csharp
public string DisplayName { get; }
```

- *Type:* string

---

##### `MitreTactics`<sup>Required</sup> <a name="MitreTactics" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTactics"></a>

```csharp
public string[] MitreTactics { get; }
```

- *Type:* string[]

---

##### `MitreTechniqueIds`<sup>Required</sup> <a name="MitreTechniqueIds" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniqueIds"></a>

```csharp
public string[] MitreTechniqueIds { get; }
```

- *Type:* string[]

---

##### `MitreTechniques`<sup>Required</sup> <a name="MitreTechniques" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.mitreTechniques"></a>

```csharp
public string[] MitreTechniques { get; }
```

- *Type:* string[]

---

##### `ParserIds`<sup>Required</sup> <a name="ParserIds" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.parserIds"></a>

```csharp
public string[] ParserIds { get; }
```

- *Type:* string[]

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfig"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference ProviderConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference">DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference</a>

---

##### `Resource`<sup>Required</sup> <a name="Resource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.resource"></a>

```csharp
public string Resource { get; }
```

- *Type:* string

---

##### `RuleType`<sup>Required</sup> <a name="RuleType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.ruleType"></a>

```csharp
public string RuleType { get; }
```

- *Type:* string

---

##### `Severity`<sup>Required</sup> <a name="Severity" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.severity"></a>

```csharp
public string Severity { get; }
```

- *Type:* string

---

##### `Template`<sup>Required</sup> <a name="Template" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.template"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference Template { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.providerConfigInput"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleProviderConfig ProviderConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRule.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksLakewatchContentLibraryRuleConfig <a name="DataDatabricksLakewatchContentLibraryRuleConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    DataDatabricksLakewatchContentLibraryRuleProviderConfig ProviderConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#name \| DataDatabricksLakewatchContentLibraryRule#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#provider_config \| DataDatabricksLakewatchContentLibraryRule#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#name | DataDatabricksLakewatchContentLibraryRule#name}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleConfig.property.providerConfig"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleProviderConfig ProviderConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#provider_config | DataDatabricksLakewatchContentLibraryRule#provider_config}.

---

### DataDatabricksLakewatchContentLibraryRuleProviderConfig <a name="DataDatabricksLakewatchContentLibraryRuleProviderConfig" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleProviderConfig {
    string WorkspaceId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#workspace_id \| DataDatabricksLakewatchContentLibraryRule#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#workspace_id | DataDatabricksLakewatchContentLibraryRule#workspace_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplate <a name="DataDatabricksLakewatchContentLibraryRuleTemplate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplate {

};
```


### DataDatabricksLakewatchContentLibraryRuleTemplateBatch <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatch" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateBatch {
    DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom Custom = null,
    DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql Sql = null,
    string WarehouseId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.custom">Custom</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#custom \| DataDatabricksLakewatchContentLibraryRule#custom}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.sql">Sql</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#sql \| DataDatabricksLakewatchContentLibraryRule#sql}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.warehouseId">WarehouseId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#warehouse_id \| DataDatabricksLakewatchContentLibraryRule#warehouse_id}. |

---

##### `Custom`<sup>Optional</sup> <a name="Custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.custom"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom Custom { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#custom | DataDatabricksLakewatchContentLibraryRule#custom}.

---

##### `Sql`<sup>Optional</sup> <a name="Sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.sql"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql Sql { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#sql | DataDatabricksLakewatchContentLibraryRule#sql}.

---

##### `WarehouseId`<sup>Optional</sup> <a name="WarehouseId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch.property.warehouseId"></a>

```csharp
public string WarehouseId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#warehouse_id | DataDatabricksLakewatchContentLibraryRule#warehouse_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom {
    string Notebook,
    System.Collections.Generic.IDictionary<string, string> Options = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.notebook">Notebook</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#notebook \| DataDatabricksLakewatchContentLibraryRule#notebook}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.options">Options</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#options \| DataDatabricksLakewatchContentLibraryRule#options}. |

---

##### `Notebook`<sup>Required</sup> <a name="Notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.notebook"></a>

```csharp
public string Notebook { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#notebook | DataDatabricksLakewatchContentLibraryRule#notebook}.

---

##### `Options`<sup>Optional</sup> <a name="Options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom.property.options"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Options { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#options | DataDatabricksLakewatchContentLibraryRule#options}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql {
    string Query,
    string DefaultCatalogName = null,
    string DefaultSchemaName = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.query">Query</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#query \| DataDatabricksLakewatchContentLibraryRule#query}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultCatalogName">DefaultCatalogName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name \| DataDatabricksLakewatchContentLibraryRule#default_catalog_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultSchemaName">DefaultSchemaName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name \| DataDatabricksLakewatchContentLibraryRule#default_schema_name}. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.query"></a>

```csharp
public string Query { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#query | DataDatabricksLakewatchContentLibraryRule#query}.

---

##### `DefaultCatalogName`<sup>Optional</sup> <a name="DefaultCatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultCatalogName"></a>

```csharp
public string DefaultCatalogName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#default_catalog_name | DataDatabricksLakewatchContentLibraryRule#default_catalog_name}.

---

##### `DefaultSchemaName`<sup>Optional</sup> <a name="DefaultSchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql.property.defaultSchemaName"></a>

```csharp
public string DefaultSchemaName { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#default_schema_name | DataDatabricksLakewatchContentLibraryRule#default_schema_name}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateMitre <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitre" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateMitre {
    string SubTechnique = null,
    string SubTechniqueId = null,
    string Tactic = null,
    string Taxonomy = null,
    string Technique = null,
    string TechniqueId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechnique">SubTechnique</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#sub_technique \| DataDatabricksLakewatchContentLibraryRule#sub_technique}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechniqueId">SubTechniqueId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#sub_technique_id \| DataDatabricksLakewatchContentLibraryRule#sub_technique_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.tactic">Tactic</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#tactic \| DataDatabricksLakewatchContentLibraryRule#tactic}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.taxonomy">Taxonomy</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#taxonomy \| DataDatabricksLakewatchContentLibraryRule#taxonomy}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.technique">Technique</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#technique \| DataDatabricksLakewatchContentLibraryRule#technique}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.techniqueId">TechniqueId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#technique_id \| DataDatabricksLakewatchContentLibraryRule#technique_id}. |

---

##### `SubTechnique`<sup>Optional</sup> <a name="SubTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechnique"></a>

```csharp
public string SubTechnique { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#sub_technique | DataDatabricksLakewatchContentLibraryRule#sub_technique}.

---

##### `SubTechniqueId`<sup>Optional</sup> <a name="SubTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.subTechniqueId"></a>

```csharp
public string SubTechniqueId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#sub_technique_id | DataDatabricksLakewatchContentLibraryRule#sub_technique_id}.

---

##### `Tactic`<sup>Optional</sup> <a name="Tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.tactic"></a>

```csharp
public string Tactic { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#tactic | DataDatabricksLakewatchContentLibraryRule#tactic}.

---

##### `Taxonomy`<sup>Optional</sup> <a name="Taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.taxonomy"></a>

```csharp
public string Taxonomy { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#taxonomy | DataDatabricksLakewatchContentLibraryRule#taxonomy}.

---

##### `Technique`<sup>Optional</sup> <a name="Technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.technique"></a>

```csharp
public string Technique { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#technique | DataDatabricksLakewatchContentLibraryRule#technique}.

---

##### `TechniqueId`<sup>Optional</sup> <a name="TechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre.property.techniqueId"></a>

```csharp
public string TechniqueId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#technique_id | DataDatabricksLakewatchContentLibraryRule#technique_id}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateOutput <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateOutput {
    System.Collections.Generic.IDictionary<string, string> Context = null,
    bool|IResolvable DefaultContext = null,
    string EventTimeColumn = null,
    string Summary = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.context">Context</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#context \| DataDatabricksLakewatchContentLibraryRule#context}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.defaultContext">DefaultContext</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#default_context \| DataDatabricksLakewatchContentLibraryRule#default_context}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.eventTimeColumn">EventTimeColumn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#event_time_column \| DataDatabricksLakewatchContentLibraryRule#event_time_column}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.summary">Summary</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#summary \| DataDatabricksLakewatchContentLibraryRule#summary}. |

---

##### `Context`<sup>Optional</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.context"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Context { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#context | DataDatabricksLakewatchContentLibraryRule#context}.

---

##### `DefaultContext`<sup>Optional</sup> <a name="DefaultContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.defaultContext"></a>

```csharp
public bool|IResolvable DefaultContext { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#default_context | DataDatabricksLakewatchContentLibraryRule#default_context}.

---

##### `EventTimeColumn`<sup>Optional</sup> <a name="EventTimeColumn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.eventTimeColumn"></a>

```csharp
public string EventTimeColumn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#event_time_column | DataDatabricksLakewatchContentLibraryRule#event_time_column}.

---

##### `Summary`<sup>Optional</sup> <a name="Summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput.property.summary"></a>

```csharp
public string Summary { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#summary | DataDatabricksLakewatchContentLibraryRule#summary}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateSchedule <a name="DataDatabricksLakewatchContentLibraryRuleTemplateSchedule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateSchedule {
    string AtLeastEvery = null,
    string CronExpression = null,
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.atLeastEvery">AtLeastEvery</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#at_least_every \| DataDatabricksLakewatchContentLibraryRule#at_least_every}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.cronExpression">CronExpression</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#cron_expression \| DataDatabricksLakewatchContentLibraryRule#cron_expression}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#enabled \| DataDatabricksLakewatchContentLibraryRule#enabled}. |

---

##### `AtLeastEvery`<sup>Optional</sup> <a name="AtLeastEvery" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.atLeastEvery"></a>

```csharp
public string AtLeastEvery { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#at_least_every | DataDatabricksLakewatchContentLibraryRule#at_least_every}.

---

##### `CronExpression`<sup>Optional</sup> <a name="CronExpression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.cronExpression"></a>

```csharp
public string CronExpression { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#cron_expression | DataDatabricksLakewatchContentLibraryRule#cron_expression}.

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#enabled | DataDatabricksLakewatchContentLibraryRule#enabled}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreaming <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreaming" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateStreaming {
    DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate Predicate,
    DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource Source
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.predicate">Predicate</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#predicate \| DataDatabricksLakewatchContentLibraryRule#predicate}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.source">Source</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#source \| DataDatabricksLakewatchContentLibraryRule#source}. |

---

##### `Predicate`<sup>Required</sup> <a name="Predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.predicate"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate Predicate { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#predicate | DataDatabricksLakewatchContentLibraryRule#predicate}.

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming.property.source"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource Source { get; set; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#source | DataDatabricksLakewatchContentLibraryRule#source}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate {
    string Expression
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.property.expression">Expression</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#expression \| DataDatabricksLakewatchContentLibraryRule#expression}. |

---

##### `Expression`<sup>Required</sup> <a name="Expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate.property.expression"></a>

```csharp
public string Expression { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#expression | DataDatabricksLakewatchContentLibraryRule#expression}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource {
    string Table
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.property.table">Table</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#table \| DataDatabricksLakewatchContentLibraryRule#table}. |

---

##### `Table`<sup>Required</sup> <a name="Table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource.property.table"></a>

```csharp
public string Table { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#table | DataDatabricksLakewatchContentLibraryRule#table}.

---

### DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters {

};
```


### DataDatabricksLakewatchContentLibraryRuleTemplateTimerange <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTimerange" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateTimerange {
    string ExtendLookback = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.property.extendLookback">ExtendLookback</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#extend_lookback \| DataDatabricksLakewatchContentLibraryRule#extend_lookback}. |

---

##### `ExtendLookback`<sup>Optional</sup> <a name="ExtendLookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange.property.extendLookback"></a>

```csharp
public string ExtendLookback { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/lakewatch_content_library_rule#extend_lookback | DataDatabricksLakewatchContentLibraryRule#extend_lookback}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.resetWorkspaceId"></a>

```csharp
private void ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceIdInput"></a>

```csharp
public string WorkspaceIdInput { get; }
```

- *Type:* string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.workspaceId"></a>

```csharp
public string WorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleProviderConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleProviderConfig">DataDatabricksLakewatchContentLibraryRuleProviderConfig</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resetOptions">ResetOptions</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetOptions` <a name="ResetOptions" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.resetOptions"></a>

```csharp
private void ResetOptions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebookInput">NotebookInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.optionsInput">OptionsInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebook">Notebook</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.options">Options</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `NotebookInput`<sup>Optional</sup> <a name="NotebookInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebookInput"></a>

```csharp
public string NotebookInput { get; }
```

- *Type:* string

---

##### `OptionsInput`<sup>Optional</sup> <a name="OptionsInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.optionsInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> OptionsInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `Notebook`<sup>Required</sup> <a name="Notebook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.notebook"></a>

```csharp
public string Notebook { get; }
```

- *Type:* string

---

##### `Options`<sup>Required</sup> <a name="Options" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.options"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Options { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom">PutCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql">PutSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetCustom">ResetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetSql">ResetSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetWarehouseId">ResetWarehouseId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCustom` <a name="PutCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom"></a>

```csharp
private void PutCustom(DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putCustom.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---

##### `PutSql` <a name="PutSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql"></a>

```csharp
private void PutSql(DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.putSql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---

##### `ResetCustom` <a name="ResetCustom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetCustom"></a>

```csharp
private void ResetCustom()
```

##### `ResetSql` <a name="ResetSql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetSql"></a>

```csharp
private void ResetSql()
```

##### `ResetWarehouseId` <a name="ResetWarehouseId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.resetWarehouseId"></a>

```csharp
private void ResetWarehouseId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.custom">Custom</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sql">Sql</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.customInput">CustomInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sqlInput">SqlInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseIdInput">WarehouseIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseId">WarehouseId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch">DataDatabricksLakewatchContentLibraryRuleTemplateBatch</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Custom`<sup>Required</sup> <a name="Custom" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.custom"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference Custom { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustomOutputReference</a>

---

##### `Sql`<sup>Required</sup> <a name="Sql" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sql"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference Sql { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference</a>

---

##### `CustomInput`<sup>Optional</sup> <a name="CustomInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.customInput"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom CustomInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom">DataDatabricksLakewatchContentLibraryRuleTemplateBatchCustom</a>

---

##### `SqlInput`<sup>Optional</sup> <a name="SqlInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.sqlInput"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql SqlInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---

##### `WarehouseIdInput`<sup>Optional</sup> <a name="WarehouseIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseIdInput"></a>

```csharp
public string WarehouseIdInput { get; }
```

- *Type:* string

---

##### `WarehouseId`<sup>Required</sup> <a name="WarehouseId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.warehouseId"></a>

```csharp
public string WarehouseId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateBatch InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatch">DataDatabricksLakewatchContentLibraryRuleTemplateBatch</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultCatalogName">ResetDefaultCatalogName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultSchemaName">ResetDefaultSchemaName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDefaultCatalogName` <a name="ResetDefaultCatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultCatalogName"></a>

```csharp
private void ResetDefaultCatalogName()
```

##### `ResetDefaultSchemaName` <a name="ResetDefaultSchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.resetDefaultSchemaName"></a>

```csharp
private void ResetDefaultSchemaName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogNameInput">DefaultCatalogNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaNameInput">DefaultSchemaNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.queryInput">QueryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogName">DefaultCatalogName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaName">DefaultSchemaName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.query">Query</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DefaultCatalogNameInput`<sup>Optional</sup> <a name="DefaultCatalogNameInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogNameInput"></a>

```csharp
public string DefaultCatalogNameInput { get; }
```

- *Type:* string

---

##### `DefaultSchemaNameInput`<sup>Optional</sup> <a name="DefaultSchemaNameInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaNameInput"></a>

```csharp
public string DefaultSchemaNameInput { get; }
```

- *Type:* string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.queryInput"></a>

```csharp
public string QueryInput { get; }
```

- *Type:* string

---

##### `DefaultCatalogName`<sup>Required</sup> <a name="DefaultCatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultCatalogName"></a>

```csharp
public string DefaultCatalogName { get; }
```

- *Type:* string

---

##### `DefaultSchemaName`<sup>Required</sup> <a name="DefaultSchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.defaultSchemaName"></a>

```csharp
public string DefaultSchemaName { get; }
```

- *Type:* string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.query"></a>

```csharp
public string Query { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSqlOutputReference.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql">DataDatabricksLakewatchContentLibraryRuleTemplateBatchSql</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateMitreList <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitreList" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateMitreList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get"></a>

```csharp
private DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksLakewatchContentLibraryRuleTemplateMitre[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>[]

---


### DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechnique">ResetSubTechnique</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechniqueId">ResetSubTechniqueId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTactic">ResetTactic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTaxonomy">ResetTaxonomy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechnique">ResetTechnique</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechniqueId">ResetTechniqueId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSubTechnique` <a name="ResetSubTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechnique"></a>

```csharp
private void ResetSubTechnique()
```

##### `ResetSubTechniqueId` <a name="ResetSubTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetSubTechniqueId"></a>

```csharp
private void ResetSubTechniqueId()
```

##### `ResetTactic` <a name="ResetTactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTactic"></a>

```csharp
private void ResetTactic()
```

##### `ResetTaxonomy` <a name="ResetTaxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTaxonomy"></a>

```csharp
private void ResetTaxonomy()
```

##### `ResetTechnique` <a name="ResetTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechnique"></a>

```csharp
private void ResetTechnique()
```

##### `ResetTechniqueId` <a name="ResetTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.resetTechniqueId"></a>

```csharp
private void ResetTechniqueId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueIdInput">SubTechniqueIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueInput">SubTechniqueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tacticInput">TacticInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomyInput">TaxonomyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueIdInput">TechniqueIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueInput">TechniqueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechnique">SubTechnique</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueId">SubTechniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tactic">Tactic</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomy">Taxonomy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.technique">Technique</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueId">TechniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `SubTechniqueIdInput`<sup>Optional</sup> <a name="SubTechniqueIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueIdInput"></a>

```csharp
public string SubTechniqueIdInput { get; }
```

- *Type:* string

---

##### `SubTechniqueInput`<sup>Optional</sup> <a name="SubTechniqueInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueInput"></a>

```csharp
public string SubTechniqueInput { get; }
```

- *Type:* string

---

##### `TacticInput`<sup>Optional</sup> <a name="TacticInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tacticInput"></a>

```csharp
public string TacticInput { get; }
```

- *Type:* string

---

##### `TaxonomyInput`<sup>Optional</sup> <a name="TaxonomyInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomyInput"></a>

```csharp
public string TaxonomyInput { get; }
```

- *Type:* string

---

##### `TechniqueIdInput`<sup>Optional</sup> <a name="TechniqueIdInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueIdInput"></a>

```csharp
public string TechniqueIdInput { get; }
```

- *Type:* string

---

##### `TechniqueInput`<sup>Optional</sup> <a name="TechniqueInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueInput"></a>

```csharp
public string TechniqueInput { get; }
```

- *Type:* string

---

##### `SubTechnique`<sup>Required</sup> <a name="SubTechnique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechnique"></a>

```csharp
public string SubTechnique { get; }
```

- *Type:* string

---

##### `SubTechniqueId`<sup>Required</sup> <a name="SubTechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.subTechniqueId"></a>

```csharp
public string SubTechniqueId { get; }
```

- *Type:* string

---

##### `Tactic`<sup>Required</sup> <a name="Tactic" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.tactic"></a>

```csharp
public string Tactic { get; }
```

- *Type:* string

---

##### `Taxonomy`<sup>Required</sup> <a name="Taxonomy" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.taxonomy"></a>

```csharp
public string Taxonomy { get; }
```

- *Type:* string

---

##### `Technique`<sup>Required</sup> <a name="Technique" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.technique"></a>

```csharp
public string Technique { get; }
```

- *Type:* string

---

##### `TechniqueId`<sup>Required</sup> <a name="TechniqueId" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.techniqueId"></a>

```csharp
public string TechniqueId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateMitre InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitre">DataDatabricksLakewatchContentLibraryRuleTemplateMitre</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetContext">ResetContext</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetDefaultContext">ResetDefaultContext</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetEventTimeColumn">ResetEventTimeColumn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetSummary">ResetSummary</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetContext` <a name="ResetContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetContext"></a>

```csharp
private void ResetContext()
```

##### `ResetDefaultContext` <a name="ResetDefaultContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetDefaultContext"></a>

```csharp
private void ResetDefaultContext()
```

##### `ResetEventTimeColumn` <a name="ResetEventTimeColumn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetEventTimeColumn"></a>

```csharp
private void ResetEventTimeColumn()
```

##### `ResetSummary` <a name="ResetSummary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.resetSummary"></a>

```csharp
private void ResetSummary()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.contextInput">ContextInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContextInput">DefaultContextInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumnInput">EventTimeColumnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summaryInput">SummaryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.context">Context</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContext">DefaultContext</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumn">EventTimeColumn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summary">Summary</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput">DataDatabricksLakewatchContentLibraryRuleTemplateOutput</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ContextInput`<sup>Optional</sup> <a name="ContextInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.contextInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> ContextInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `DefaultContextInput`<sup>Optional</sup> <a name="DefaultContextInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContextInput"></a>

```csharp
public bool|IResolvable DefaultContextInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EventTimeColumnInput`<sup>Optional</sup> <a name="EventTimeColumnInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumnInput"></a>

```csharp
public string EventTimeColumnInput { get; }
```

- *Type:* string

---

##### `SummaryInput`<sup>Optional</sup> <a name="SummaryInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summaryInput"></a>

```csharp
public string SummaryInput { get; }
```

- *Type:* string

---

##### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.context"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Context { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `DefaultContext`<sup>Required</sup> <a name="DefaultContext" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.defaultContext"></a>

```csharp
public bool|IResolvable DefaultContext { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EventTimeColumn`<sup>Required</sup> <a name="EventTimeColumn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.eventTimeColumn"></a>

```csharp
public string EventTimeColumn { get; }
```

- *Type:* string

---

##### `Summary`<sup>Required</sup> <a name="Summary" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.summary"></a>

```csharp
public string Summary { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateOutput InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutput">DataDatabricksLakewatchContentLibraryRuleTemplateOutput</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.annotations">Annotations</a></code> | <code>Io.Cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.batch">Batch</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.catalogName">CatalogName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.category">Category</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplication">Deduplication</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplicationTimeWindow">DeduplicationTimeWindow</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.description">Description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fidelity">Fidelity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.mitre">Mitre</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList">DataDatabricksLakewatchContentLibraryRuleTemplateMitreList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.objective">Objective</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.output">Output</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.references">References</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.runbook">Runbook</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schedule">Schedule</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schemaName">SchemaName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.streaming">Streaming</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.suppressUntilTime">SuppressUntilTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.tableParameters">TableParameters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap">DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.timerange">Timerange</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate">DataDatabricksLakewatchContentLibraryRuleTemplate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Annotations`<sup>Required</sup> <a name="Annotations" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.annotations"></a>

```csharp
public StringMap Annotations { get; }
```

- *Type:* Io.Cdktn.StringMap

---

##### `Batch`<sup>Required</sup> <a name="Batch" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.batch"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference Batch { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateBatchOutputReference</a>

---

##### `CatalogName`<sup>Required</sup> <a name="CatalogName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.catalogName"></a>

```csharp
public string CatalogName { get; }
```

- *Type:* string

---

##### `Category`<sup>Required</sup> <a name="Category" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.category"></a>

```csharp
public string Category { get; }
```

- *Type:* string

---

##### `Deduplication`<sup>Required</sup> <a name="Deduplication" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplication"></a>

```csharp
public string Deduplication { get; }
```

- *Type:* string

---

##### `DeduplicationTimeWindow`<sup>Required</sup> <a name="DeduplicationTimeWindow" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.deduplicationTimeWindow"></a>

```csharp
public string DeduplicationTimeWindow { get; }
```

- *Type:* string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.description"></a>

```csharp
public string Description { get; }
```

- *Type:* string

---

##### `Fidelity`<sup>Required</sup> <a name="Fidelity" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.fidelity"></a>

```csharp
public string Fidelity { get; }
```

- *Type:* string

---

##### `Mitre`<sup>Required</sup> <a name="Mitre" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.mitre"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateMitreList Mitre { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateMitreList">DataDatabricksLakewatchContentLibraryRuleTemplateMitreList</a>

---

##### `Objective`<sup>Required</sup> <a name="Objective" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.objective"></a>

```csharp
public string Objective { get; }
```

- *Type:* string

---

##### `Output`<sup>Required</sup> <a name="Output" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.output"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference Output { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateOutputOutputReference</a>

---

##### `References`<sup>Required</sup> <a name="References" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.references"></a>

```csharp
public string[] References { get; }
```

- *Type:* string[]

---

##### `Runbook`<sup>Required</sup> <a name="Runbook" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.runbook"></a>

```csharp
public string Runbook { get; }
```

- *Type:* string

---

##### `Schedule`<sup>Required</sup> <a name="Schedule" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schedule"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference Schedule { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference</a>

---

##### `SchemaName`<sup>Required</sup> <a name="SchemaName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.schemaName"></a>

```csharp
public string SchemaName { get; }
```

- *Type:* string

---

##### `Streaming`<sup>Required</sup> <a name="Streaming" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.streaming"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference Streaming { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference</a>

---

##### `SuppressUntilTime`<sup>Required</sup> <a name="SuppressUntilTime" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.suppressUntilTime"></a>

```csharp
public string SuppressUntilTime { get; }
```

- *Type:* string

---

##### `TableParameters`<sup>Required</sup> <a name="TableParameters" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.tableParameters"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap TableParameters { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap">DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap</a>

---

##### `Timerange`<sup>Required</sup> <a name="Timerange" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.timerange"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference Timerange { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplate InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplate">DataDatabricksLakewatchContentLibraryRuleTemplate</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetAtLeastEvery">ResetAtLeastEvery</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetCronExpression">ResetCronExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAtLeastEvery` <a name="ResetAtLeastEvery" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetAtLeastEvery"></a>

```csharp
private void ResetAtLeastEvery()
```

##### `ResetCronExpression` <a name="ResetCronExpression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetCronExpression"></a>

```csharp
private void ResetCronExpression()
```

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEveryInput">AtLeastEveryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpressionInput">CronExpressionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEvery">AtLeastEvery</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpression">CronExpression</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule">DataDatabricksLakewatchContentLibraryRuleTemplateSchedule</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AtLeastEveryInput`<sup>Optional</sup> <a name="AtLeastEveryInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEveryInput"></a>

```csharp
public string AtLeastEveryInput { get; }
```

- *Type:* string

---

##### `CronExpressionInput`<sup>Optional</sup> <a name="CronExpressionInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpressionInput"></a>

```csharp
public string CronExpressionInput { get; }
```

- *Type:* string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `AtLeastEvery`<sup>Required</sup> <a name="AtLeastEvery" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.atLeastEvery"></a>

```csharp
public string AtLeastEvery { get; }
```

- *Type:* string

---

##### `CronExpression`<sup>Required</sup> <a name="CronExpression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.cronExpression"></a>

```csharp
public string CronExpression { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateScheduleOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateSchedule InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateSchedule">DataDatabricksLakewatchContentLibraryRuleTemplateSchedule</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate">PutPredicate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource">PutSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPredicate` <a name="PutPredicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate"></a>

```csharp
private void PutPredicate(DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putPredicate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---

##### `PutSource` <a name="PutSource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource"></a>

```csharp
private void PutSource(DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.putSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicate">Predicate</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.source">Source</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicateInput">PredicateInput</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.sourceInput">SourceInput</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming">DataDatabricksLakewatchContentLibraryRuleTemplateStreaming</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Predicate`<sup>Required</sup> <a name="Predicate" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicate"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference Predicate { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference</a>

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.source"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference Source { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference</a>

---

##### `PredicateInput`<sup>Optional</sup> <a name="PredicateInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.predicateInput"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate PredicateInput { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---

##### `SourceInput`<sup>Optional</sup> <a name="SourceInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.sourceInput"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource SourceInput { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreaming InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreaming">DataDatabricksLakewatchContentLibraryRuleTemplateStreaming</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expressionInput">ExpressionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expression">Expression</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExpressionInput`<sup>Optional</sup> <a name="ExpressionInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expressionInput"></a>

```csharp
public string ExpressionInput { get; }
```

- *Type:* string

---

##### `Expression`<sup>Required</sup> <a name="Expression" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.expression"></a>

```csharp
public string Expression { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicateOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingPredicate</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.tableInput">TableInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.table">Table</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `TableInput`<sup>Optional</sup> <a name="TableInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.tableInput"></a>

```csharp
public string TableInput { get; }
```

- *Type:* string

---

##### `Table`<sup>Required</sup> <a name="Table" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.table"></a>

```csharp
public string Table { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSourceOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource">DataDatabricksLakewatchContentLibraryRuleTemplateStreamingSource</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get">Get</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get"></a>

```csharp
private DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference Get(string Key)
```

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersMap.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, string ComplexObjectKey);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.complexObjectKey">ComplexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectKey`<sup>Required</sup> <a name="ComplexObjectKey" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.displayName">DisplayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.parserIds">ParserIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters">DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DisplayName`<sup>Required</sup> <a name="DisplayName" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.displayName"></a>

```csharp
public string DisplayName { get; }
```

- *Type:* string

---

##### `ParserIds`<sup>Required</sup> <a name="ParserIds" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.parserIds"></a>

```csharp
public string[] ParserIds { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParametersOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters">DataDatabricksLakewatchContentLibraryRuleTemplateTableParameters</a>

---


### DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference <a name="DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resetExtendLookback">ResetExtendLookback</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetExtendLookback` <a name="ResetExtendLookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.resetExtendLookback"></a>

```csharp
private void ResetExtendLookback()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookbackInput">ExtendLookbackInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookback">ExtendLookback</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange">DataDatabricksLakewatchContentLibraryRuleTemplateTimerange</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExtendLookbackInput`<sup>Optional</sup> <a name="ExtendLookbackInput" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookbackInput"></a>

```csharp
public string ExtendLookbackInput { get; }
```

- *Type:* string

---

##### `ExtendLookback`<sup>Required</sup> <a name="ExtendLookback" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.extendLookback"></a>

```csharp
public string ExtendLookback { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerangeOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksLakewatchContentLibraryRuleTemplateTimerange InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksLakewatchContentLibraryRule.DataDatabricksLakewatchContentLibraryRuleTemplateTimerange">DataDatabricksLakewatchContentLibraryRuleTemplateTimerange</a>

---




# `dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule <a name="`dataDatabricksAccountIamIdentityVisibilityFiltersV2` Submodule" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2 <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2 | databricks_account_iam_identity_visibility_filters_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2(Construct Scope, string Id, DataDatabricksAccountIamIdentityVisibilityFiltersV2Config Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config">DataDatabricksAccountIamIdentityVisibilityFiltersV2Config</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config">DataDatabricksAccountIamIdentityVisibilityFiltersV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize">ResetPageSize</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `ResetPageSize` <a name="ResetPageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.resetPageSize"></a>

```csharp
private void ResetPageSize()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksAccountIamIdentityVisibilityFiltersV2.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksAccountIamIdentityVisibilityFiltersV2.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksAccountIamIdentityVisibilityFiltersV2.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

DataDatabricksAccountIamIdentityVisibilityFiltersV2.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFiltersV2 resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataDatabricksAccountIamIdentityVisibilityFiltersV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFiltersV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters">IdentityVisibilityFilters</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput">PageSizeInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput">ParentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize">PageSize</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent">Parent</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `IdentityVisibilityFilters`<sup>Required</sup> <a name="IdentityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.identityVisibilityFilters"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList IdentityVisibilityFilters { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList</a>

---

##### `PageSizeInput`<sup>Optional</sup> <a name="PageSizeInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSizeInput"></a>

```csharp
public double PageSizeInput { get; }
```

- *Type:* double

---

##### `ParentInput`<sup>Optional</sup> <a name="ParentInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parentInput"></a>

```csharp
public string ParentInput { get; }
```

- *Type:* string

---

##### `PageSize`<sup>Required</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.pageSize"></a>

```csharp
public double PageSize { get; }
```

- *Type:* double

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.parent"></a>

```csharp
public string Parent { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2Config <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2Config {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Parent,
    double PageSize = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent">Parent</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize">PageSize</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Parent`<sup>Required</sup> <a name="Parent" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.parent"></a>

```csharp
public string Parent { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#parent | DataDatabricksAccountIamIdentityVisibilityFiltersV2#parent}.

---

##### `PageSize`<sup>Optional</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2Config.property.pageSize"></a>

```csharp
public double PageSize { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#page_size | DataDatabricksAccountIamIdentityVisibilityFiltersV2#page_size}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters {
    string Name
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#name | DataDatabricksAccountIamIdentityVisibilityFiltersV2#name}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact {
    string ExternalId
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId">ExternalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}. |

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact.property.externalId"></a>

```csharp
public string ExternalId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#external_id | DataDatabricksAccountIamIdentityVisibilityFiltersV2#external_id}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix {
    string DisplayNamePrefix
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}. |

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix.property.displayNamePrefix"></a>

```csharp
public string DisplayNamePrefix { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_prefix | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_prefix}.

---

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex {
    string DisplayNameRegex
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex">DisplayNameRegex</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex \| DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}. |

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex.property.displayNameRegex"></a>

```csharp
public string DisplayNameRegex { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filters_v2#display_name_regex | DataDatabricksAccountIamIdentityVisibilityFiltersV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId">ExternalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalIdInput"></a>

```csharp
public string ExternalIdInput { get; }
```

- *Type:* string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.externalId"></a>

```csharp
public string ExternalId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExact</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get"></a>

```csharp
private DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersList.property.internalValue"></a>

```csharp
public IResolvable|DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>[]

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType">PrincipalType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Exact`<sup>Required</sup> <a name="Exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.exact"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference Exact { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersExactOutputReference</a>

---

##### `Prefix`<sup>Required</sup> <a name="Prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.prefix"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference Prefix { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference</a>

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.principalType"></a>

```csharp
public string PrincipalType { get; }
```

- *Type:* string

---

##### `Regex`<sup>Required</sup> <a name="Regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.regex"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference Regex { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFilters</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput">DisplayNamePrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DisplayNamePrefixInput`<sup>Optional</sup> <a name="DisplayNamePrefixInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefixInput"></a>

```csharp
public string DisplayNamePrefixInput { get; }
```

- *Type:* string

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.displayNamePrefix"></a>

```csharp
public string DisplayNamePrefix { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefixOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersPrefix</a>

---


### DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Databricks;

new DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput">DisplayNameRegexInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex">DisplayNameRegex</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DisplayNameRegexInput`<sup>Optional</sup> <a name="DisplayNameRegexInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegexInput"></a>

```csharp
public string DisplayNameRegexInput { get; }
```

- *Type:* string

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.displayNameRegex"></a>

```csharp
public string DisplayNameRegex { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegexOutputReference.property.internalValue"></a>

```csharp
public DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFiltersV2.DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex">DataDatabricksAccountIamIdentityVisibilityFiltersV2IdentityVisibilityFiltersRegex</a>

---




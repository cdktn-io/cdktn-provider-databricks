# `dataDatabricksZeroOpsAgents` Submodule <a name="`dataDatabricksZeroOpsAgents` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgents <a name="DataDatabricksZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents | databricks_zero_ops_agents}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgents(scope Construct, id *string, config DataDatabricksZeroOpsAgentsConfig) DataDatabricksZeroOpsAgents
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig">DataDatabricksZeroOpsAgentsConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig"></a>

```go
func PutProviderConfig(value DataDatabricksZeroOpsAgentsProviderConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

---

##### `ResetPageSize` <a name="ResetPageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetPageSize"></a>

```go
func ResetPageSize()
```

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.resetProviderConfig"></a>

```go
func ResetProviderConfig()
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

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.DataDatabricksZeroOpsAgents_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.DataDatabricksZeroOpsAgents_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.DataDatabricksZeroOpsAgents_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.DataDatabricksZeroOpsAgents_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgents resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataDatabricksZeroOpsAgents to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataDatabricksZeroOpsAgents that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgents to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents">ZeroOpsAgents</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput">PageSizeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput">ProviderConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize">PageSize</a></code> | <code>*f64</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfig"></a>

```go
func ProviderConfig() DataDatabricksZeroOpsAgentsProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `ZeroOpsAgents`<sup>Required</sup> <a name="ZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.zeroOpsAgents"></a>

```go
func ZeroOpsAgents() DataDatabricksZeroOpsAgentsZeroOpsAgentsList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList">DataDatabricksZeroOpsAgentsZeroOpsAgentsList</a>

---

##### `PageSizeInput`<sup>Optional</sup> <a name="PageSizeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSizeInput"></a>

```go
func PageSizeInput() *f64
```

- *Type:* *f64

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.providerConfigInput"></a>

```go
func ProviderConfigInput() interface{}
```

- *Type:* interface{}

---

##### `PageSize`<sup>Required</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.pageSize"></a>

```go
func PageSize() *f64
```

- *Type:* *f64

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgents.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentsConfig <a name="DataDatabricksZeroOpsAgentsConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	PageSize: *f64,
	ProviderConfig: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize">PageSize</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#page_size \| DataDatabricksZeroOpsAgents#page_size}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `PageSize`<sup>Optional</sup> <a name="PageSize" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.pageSize"></a>

```go
PageSize *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#page_size | DataDatabricksZeroOpsAgents#page_size}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsConfig.property.providerConfig"></a>

```go
ProviderConfig DataDatabricksZeroOpsAgentsProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsProviderConfig {
	WorkspaceId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```go
WorkspaceId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgents <a name="DataDatabricksZeroOpsAgentsZeroOpsAgents" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgents {
	Name: *string,
	ProviderConfig: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#name \| DataDatabricksZeroOpsAgents#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config \| DataDatabricksZeroOpsAgents#provider_config}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#name | DataDatabricksZeroOpsAgents#name}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents.property.providerConfig"></a>

```go
ProviderConfig DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#provider_config | DataDatabricksZeroOpsAgents#provider_config}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance {
	Mode: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode">Mode</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#mode \| DataDatabricksZeroOpsAgents#mode}. |

---

##### `Mode`<sup>Optional</sup> <a name="Mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance.property.mode"></a>

```go
Mode *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#mode | DataDatabricksZeroOpsAgents#mode}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig {
	WorkspaceId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id \| DataDatabricksZeroOpsAgents#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig.property.workspaceId"></a>

```go
WorkspaceId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#workspace_id | DataDatabricksZeroOpsAgents#workspace_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs {
	ServicePrincipalName: *string,
	UserName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName">UserName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.servicePrincipalName"></a>

```go
ServicePrincipalName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs.property.userName"></a>

```go
UserName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScope <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope {
	Exclude: interface{},
	Include: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude">Exclude</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#exclude \| DataDatabricksZeroOpsAgents#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include">Include</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#include \| DataDatabricksZeroOpsAgents#include}. |

---

##### `Exclude`<sup>Optional</sup> <a name="Exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.exclude"></a>

```go
Exclude interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#exclude | DataDatabricksZeroOpsAgents#exclude}.

---

##### `Include`<sup>Optional</sup> <a name="Include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope.property.include"></a>

```go
Include interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#include | DataDatabricksZeroOpsAgents#include}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude {
	JobId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId">JobId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |

---

##### `JobId`<sup>Optional</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExclude.property.jobId"></a>

```go
JobId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude {
	AllAccessible: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible,
	JobId: *string,
	Owner: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner,
	RunAs: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs,
	Schema: *string,
	Tag: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible">AllAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#all_accessible \| DataDatabricksZeroOpsAgents#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId">JobId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id \| DataDatabricksZeroOpsAgents#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner">Owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#owner \| DataDatabricksZeroOpsAgents#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#run_as \| DataDatabricksZeroOpsAgents#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema">Schema</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#schema \| DataDatabricksZeroOpsAgents#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag">Tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#tag \| DataDatabricksZeroOpsAgents#tag}. |

---

##### `AllAccessible`<sup>Optional</sup> <a name="AllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.allAccessible"></a>

```go
AllAccessible DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#all_accessible | DataDatabricksZeroOpsAgents#all_accessible}.

---

##### `JobId`<sup>Optional</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.jobId"></a>

```go
JobId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#job_id | DataDatabricksZeroOpsAgents#job_id}.

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.owner"></a>

```go
Owner DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#owner | DataDatabricksZeroOpsAgents#owner}.

---

##### `RunAs`<sup>Optional</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.runAs"></a>

```go
RunAs DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#run_as | DataDatabricksZeroOpsAgents#run_as}.

---

##### `Schema`<sup>Optional</sup> <a name="Schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.schema"></a>

```go
Schema *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#schema | DataDatabricksZeroOpsAgents#schema}.

---

##### `Tag`<sup>Optional</sup> <a name="Tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeInclude.property.tag"></a>

```go
Tag DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#tag | DataDatabricksZeroOpsAgents#tag}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible {
	ResourceTypes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner {
	ResourceTypes: *[]*string,
	ServicePrincipalName: *string,
	UserName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName">UserName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.servicePrincipalName"></a>

```go
ServicePrincipalName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner.property.userName"></a>

```go
UserName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs {
	ResourceTypes: *[]*string,
	ServicePrincipalName: *string,
	UserName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name \| DataDatabricksZeroOpsAgents#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName">UserName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name \| DataDatabricksZeroOpsAgents#user_name}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.servicePrincipalName"></a>

```go
ServicePrincipalName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#service_principal_name | DataDatabricksZeroOpsAgents#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs.property.userName"></a>

```go
UserName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#user_name | DataDatabricksZeroOpsAgents#user_name}.

---

### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

&datadatabrickszeroopsagents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag {
	Key: *string,
	ResourceTypes: *[]*string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key">Key</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#key \| DataDatabricksZeroOpsAgents#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types \| DataDatabricksZeroOpsAgents#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value">Value</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#value \| DataDatabricksZeroOpsAgents#value}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.key"></a>

```go
Key *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#key | DataDatabricksZeroOpsAgents#key}.

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#resource_types | DataDatabricksZeroOpsAgents#resource_types}.

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag.property.value"></a>

```go
Value *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agents#value | DataDatabricksZeroOpsAgents#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsProviderConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsProviderConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```go
func ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```go
func WorkspaceIdInput() *string
```

- *Type:* *string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```go
func WorkspaceId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMode` <a name="ResetMode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.resetMode"></a>

```go
func ResetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput">ModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode">Mode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModeInput`<sup>Optional</sup> <a name="ModeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.modeInput"></a>

```go
func ModeInput() *string
```

- *Type:* *string

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.mode"></a>

```go
func Mode() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentsZeroOpsAgentsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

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

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig"></a>

```go
func PutProviderConfig(value DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfig</a>

---

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.resetProviderConfig"></a>

```go
func ResetProviderConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance">AutomaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime">CreateTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath">CustomInstructionsPath</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName">DisplayName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus">PauseStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope">Scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime">UpdateTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput">ProviderConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AutomaticMaintenance`<sup>Required</sup> <a name="AutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.automaticMaintenance"></a>

```go
func AutomaticMaintenance() DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsAutomaticMaintenanceOutputReference</a>

---

##### `CreateTime`<sup>Required</sup> <a name="CreateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.createTime"></a>

```go
func CreateTime() *string
```

- *Type:* *string

---

##### `CustomInstructionsPath`<sup>Required</sup> <a name="CustomInstructionsPath" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.customInstructionsPath"></a>

```go
func CustomInstructionsPath() *string
```

- *Type:* *string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `DisplayName`<sup>Required</sup> <a name="DisplayName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.displayName"></a>

```go
func DisplayName() *string
```

- *Type:* *string

---

##### `PauseStatus`<sup>Required</sup> <a name="PauseStatus" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.pauseStatus"></a>

```go
func PauseStatus() *string
```

- *Type:* *string

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfig"></a>

```go
func ProviderConfig() DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference</a>

---

##### `RunAs`<sup>Required</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.runAs"></a>

```go
func RunAs() DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference</a>

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.scope"></a>

```go
func Scope() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference</a>

---

##### `UpdateTime`<sup>Required</sup> <a name="UpdateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.updateTime"></a>

```go
func UpdateTime() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.providerConfigInput"></a>

```go
func ProviderConfigInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentsZeroOpsAgents
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgents">DataDatabricksZeroOpsAgentsZeroOpsAgents</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.resetWorkspaceId"></a>

```go
func ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceIdInput"></a>

```go
func WorkspaceIdInput() *string
```

- *Type:* *string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.workspaceId"></a>

```go
func WorkspaceId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsProviderConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetServicePrincipalName"></a>

```go
func ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.resetUserName"></a>

```go
func ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput">UserNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName">UserName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalNameInput"></a>

```go
func ServicePrincipalNameInput() *string
```

- *Type:* *string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userNameInput"></a>

```go
func UserNameInput() *string
```

- *Type:* *string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.servicePrincipalName"></a>

```go
func ServicePrincipalName() *string
```

- *Type:* *string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.userName"></a>

```go
func UserName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsRunAs</a>

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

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

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetJobId` <a name="ResetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.resetJobId"></a>

```go
func ResetJobId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput">JobIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId">JobId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `JobIdInput`<sup>Optional</sup> <a name="JobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobIdInput"></a>

```go
func JobIdInput() *string
```

- *Type:* *string

---

##### `JobId`<sup>Required</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.jobId"></a>

```go
func JobId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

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

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAllAccessible` <a name="PutAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible"></a>

```go
func PutAllAccessible(value DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putAllAccessible.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessible</a>

---

##### `PutOwner` <a name="PutOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner"></a>

```go
func PutOwner(value DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putOwner.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwner</a>

---

##### `PutRunAs` <a name="PutRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs"></a>

```go
func PutRunAs(value DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAs</a>

---

##### `PutTag` <a name="PutTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag"></a>

```go
func PutTag(value DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTag</a>

---

##### `ResetAllAccessible` <a name="ResetAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetAllAccessible"></a>

```go
func ResetAllAccessible()
```

##### `ResetJobId` <a name="ResetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetJobId"></a>

```go
func ResetJobId()
```

##### `ResetOwner` <a name="ResetOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetOwner"></a>

```go
func ResetOwner()
```

##### `ResetRunAs` <a name="ResetRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetRunAs"></a>

```go
func ResetRunAs()
```

##### `ResetSchema` <a name="ResetSchema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetSchema"></a>

```go
func ResetSchema()
```

##### `ResetTag` <a name="ResetTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.resetTag"></a>

```go
func ResetTag()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible">AllAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner">Owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag">Tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput">AllAccessibleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput">JobIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput">OwnerInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput">RunAsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput">SchemaInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput">TagInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId">JobId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema">Schema</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AllAccessible`<sup>Required</sup> <a name="AllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessible"></a>

```go
func AllAccessible() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeAllAccessibleOutputReference</a>

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.owner"></a>

```go
func Owner() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference</a>

---

##### `RunAs`<sup>Required</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAs"></a>

```go
func RunAs() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference</a>

---

##### `Tag`<sup>Required</sup> <a name="Tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tag"></a>

```go
func Tag() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference</a>

---

##### `AllAccessibleInput`<sup>Optional</sup> <a name="AllAccessibleInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.allAccessibleInput"></a>

```go
func AllAccessibleInput() interface{}
```

- *Type:* interface{}

---

##### `JobIdInput`<sup>Optional</sup> <a name="JobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobIdInput"></a>

```go
func JobIdInput() *string
```

- *Type:* *string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.ownerInput"></a>

```go
func OwnerInput() interface{}
```

- *Type:* interface{}

---

##### `RunAsInput`<sup>Optional</sup> <a name="RunAsInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.runAsInput"></a>

```go
func RunAsInput() interface{}
```

- *Type:* interface{}

---

##### `SchemaInput`<sup>Optional</sup> <a name="SchemaInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schemaInput"></a>

```go
func SchemaInput() *string
```

- *Type:* *string

---

##### `TagInput`<sup>Optional</sup> <a name="TagInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.tagInput"></a>

```go
func TagInput() interface{}
```

- *Type:* interface{}

---

##### `JobId`<sup>Required</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.jobId"></a>

```go
func JobId() *string
```

- *Type:* *string

---

##### `Schema`<sup>Required</sup> <a name="Schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.schema"></a>

```go
func Schema() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```go
func ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.resetUserName"></a>

```go
func ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput">UserNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName">UserName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```go
func ServicePrincipalNameInput() *string
```

- *Type:* *string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```go
func UserNameInput() *string
```

- *Type:* *string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```go
func ServicePrincipalName() *string
```

- *Type:* *string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.userName"></a>

```go
func UserName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeOwnerOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```go
func ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.resetUserName"></a>

```go
func ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput">UserNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName">UserName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```go
func ServicePrincipalNameInput() *string
```

- *Type:* *string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```go
func UserNameInput() *string
```

- *Type:* *string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```go
func ServicePrincipalName() *string
```

- *Type:* *string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.userName"></a>

```go
func UserName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeRunAsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeTagOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference <a name="DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagents"

datadatabrickszeroopsagents.NewDataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutExclude` <a name="PutExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude"></a>

```go
func PutExclude(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* interface{}

---

##### `PutInclude` <a name="PutInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude"></a>

```go
func PutInclude(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetExclude` <a name="ResetExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetExclude"></a>

```go
func ResetExclude()
```

##### `ResetInclude` <a name="ResetInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.resetInclude"></a>

```go
func ResetInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude">Exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include">Include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput">ExcludeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput">IncludeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Exclude`<sup>Required</sup> <a name="Exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.exclude"></a>

```go
func Exclude() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeExcludeList</a>

---

##### `Include`<sup>Required</sup> <a name="Include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.include"></a>

```go
func Include() DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList">DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeIncludeList</a>

---

##### `ExcludeInput`<sup>Optional</sup> <a name="ExcludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.excludeInput"></a>

```go
func ExcludeInput() interface{}
```

- *Type:* interface{}

---

##### `IncludeInput`<sup>Optional</sup> <a name="IncludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.includeInput"></a>

```go
func IncludeInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScopeOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentsZeroOpsAgentsScope
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgents.DataDatabricksZeroOpsAgentsZeroOpsAgentsScope">DataDatabricksZeroOpsAgentsZeroOpsAgentsScope</a>

---




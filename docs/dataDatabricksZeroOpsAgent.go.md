# `dataDatabricksZeroOpsAgent` Submodule <a name="`dataDatabricksZeroOpsAgent` Submodule" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksZeroOpsAgent <a name="DataDatabricksZeroOpsAgent" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent | databricks_zero_ops_agent}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgent(scope Construct, id *string, config DataDatabricksZeroOpsAgentConfig) DataDatabricksZeroOpsAgent
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig">DataDatabricksZeroOpsAgentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig">DataDatabricksZeroOpsAgentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig">PutProviderConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetProviderConfig">ResetProviderConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `PutProviderConfig` <a name="PutProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig"></a>

```go
func PutProviderConfig(value DataDatabricksZeroOpsAgentProviderConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.putProviderConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

---

##### `ResetProviderConfig` <a name="ResetProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.resetProviderConfig"></a>

```go
func ResetProviderConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksZeroOpsAgent resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.DataDatabricksZeroOpsAgent_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.DataDatabricksZeroOpsAgent_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.DataDatabricksZeroOpsAgent_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.DataDatabricksZeroOpsAgent_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataDatabricksZeroOpsAgent resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataDatabricksZeroOpsAgent to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataDatabricksZeroOpsAgent that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksZeroOpsAgent to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.automaticMaintenance">AutomaticMaintenance</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.createTime">CreateTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.customInstructionsPath">CustomInstructionsPath</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.displayName">DisplayName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.pauseStatus">PauseStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference">DataDatabricksZeroOpsAgentProviderConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference">DataDatabricksZeroOpsAgentRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.scope">Scope</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference">DataDatabricksZeroOpsAgentScopeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.updateTime">UpdateTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfigInput">ProviderConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `AutomaticMaintenance`<sup>Required</sup> <a name="AutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.automaticMaintenance"></a>

```go
func AutomaticMaintenance() DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference">DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference</a>

---

##### `CreateTime`<sup>Required</sup> <a name="CreateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.createTime"></a>

```go
func CreateTime() *string
```

- *Type:* *string

---

##### `CustomInstructionsPath`<sup>Required</sup> <a name="CustomInstructionsPath" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.customInstructionsPath"></a>

```go
func CustomInstructionsPath() *string
```

- *Type:* *string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `DisplayName`<sup>Required</sup> <a name="DisplayName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.displayName"></a>

```go
func DisplayName() *string
```

- *Type:* *string

---

##### `PauseStatus`<sup>Required</sup> <a name="PauseStatus" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.pauseStatus"></a>

```go
func PauseStatus() *string
```

- *Type:* *string

---

##### `ProviderConfig`<sup>Required</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfig"></a>

```go
func ProviderConfig() DataDatabricksZeroOpsAgentProviderConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference">DataDatabricksZeroOpsAgentProviderConfigOutputReference</a>

---

##### `RunAs`<sup>Required</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.runAs"></a>

```go
func RunAs() DataDatabricksZeroOpsAgentRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference">DataDatabricksZeroOpsAgentRunAsOutputReference</a>

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.scope"></a>

```go
func Scope() DataDatabricksZeroOpsAgentScopeOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference">DataDatabricksZeroOpsAgentScopeOutputReference</a>

---

##### `UpdateTime`<sup>Required</sup> <a name="UpdateTime" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.updateTime"></a>

```go
func UpdateTime() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ProviderConfigInput`<sup>Optional</sup> <a name="ProviderConfigInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.providerConfigInput"></a>

```go
func ProviderConfigInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgent.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksZeroOpsAgentAutomaticMaintenance <a name="DataDatabricksZeroOpsAgentAutomaticMaintenance" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentAutomaticMaintenance {
	Mode: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.property.mode">Mode</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#mode \| DataDatabricksZeroOpsAgent#mode}. |

---

##### `Mode`<sup>Optional</sup> <a name="Mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance.property.mode"></a>

```go
Mode *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#mode | DataDatabricksZeroOpsAgent#mode}.

---

### DataDatabricksZeroOpsAgentConfig <a name="DataDatabricksZeroOpsAgentConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	ProviderConfig: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name \| DataDatabricksZeroOpsAgent#name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.providerConfig">ProviderConfig</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config \| DataDatabricksZeroOpsAgent#provider_config}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#name | DataDatabricksZeroOpsAgent#name}.

---

##### `ProviderConfig`<sup>Optional</sup> <a name="ProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentConfig.property.providerConfig"></a>

```go
ProviderConfig DataDatabricksZeroOpsAgentProviderConfig
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig">DataDatabricksZeroOpsAgentProviderConfig</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#provider_config | DataDatabricksZeroOpsAgent#provider_config}.

---

### DataDatabricksZeroOpsAgentProviderConfig <a name="DataDatabricksZeroOpsAgentProviderConfig" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentProviderConfig {
	WorkspaceId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id \| DataDatabricksZeroOpsAgent#workspace_id}. |

---

##### `WorkspaceId`<sup>Optional</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfig.property.workspaceId"></a>

```go
WorkspaceId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#workspace_id | DataDatabricksZeroOpsAgent#workspace_id}.

---

### DataDatabricksZeroOpsAgentRunAs <a name="DataDatabricksZeroOpsAgentRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentRunAs {
	ServicePrincipalName: *string,
	UserName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.userName">UserName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.servicePrincipalName"></a>

```go
ServicePrincipalName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs.property.userName"></a>

```go
UserName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScope <a name="DataDatabricksZeroOpsAgentScope" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScope {
	Exclude: interface{},
	Include: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.exclude">Exclude</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#exclude \| DataDatabricksZeroOpsAgent#exclude}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.include">Include</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#include \| DataDatabricksZeroOpsAgent#include}. |

---

##### `Exclude`<sup>Optional</sup> <a name="Exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.exclude"></a>

```go
Exclude interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#exclude | DataDatabricksZeroOpsAgent#exclude}.

---

##### `Include`<sup>Optional</sup> <a name="Include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope.property.include"></a>

```go
Include interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#include | DataDatabricksZeroOpsAgent#include}.

---

### DataDatabricksZeroOpsAgentScopeExclude <a name="DataDatabricksZeroOpsAgentScopeExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScopeExclude {
	JobId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.property.jobId">JobId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id \| DataDatabricksZeroOpsAgent#job_id}. |

---

##### `JobId`<sup>Optional</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExclude.property.jobId"></a>

```go
JobId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id | DataDatabricksZeroOpsAgent#job_id}.

---

### DataDatabricksZeroOpsAgentScopeInclude <a name="DataDatabricksZeroOpsAgentScopeInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScopeInclude {
	AllAccessible: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible,
	JobId: *string,
	Owner: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner,
	RunAs: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs,
	Schema: *string,
	Tag: github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.allAccessible">AllAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#all_accessible \| DataDatabricksZeroOpsAgent#all_accessible}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.jobId">JobId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id \| DataDatabricksZeroOpsAgent#job_id}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.owner">Owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#owner \| DataDatabricksZeroOpsAgent#owner}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#run_as \| DataDatabricksZeroOpsAgent#run_as}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.schema">Schema</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#schema \| DataDatabricksZeroOpsAgent#schema}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.tag">Tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#tag \| DataDatabricksZeroOpsAgent#tag}. |

---

##### `AllAccessible`<sup>Optional</sup> <a name="AllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.allAccessible"></a>

```go
AllAccessible DataDatabricksZeroOpsAgentScopeIncludeAllAccessible
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#all_accessible | DataDatabricksZeroOpsAgent#all_accessible}.

---

##### `JobId`<sup>Optional</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.jobId"></a>

```go
JobId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#job_id | DataDatabricksZeroOpsAgent#job_id}.

---

##### `Owner`<sup>Optional</sup> <a name="Owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.owner"></a>

```go
Owner DataDatabricksZeroOpsAgentScopeIncludeOwner
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#owner | DataDatabricksZeroOpsAgent#owner}.

---

##### `RunAs`<sup>Optional</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.runAs"></a>

```go
RunAs DataDatabricksZeroOpsAgentScopeIncludeRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#run_as | DataDatabricksZeroOpsAgent#run_as}.

---

##### `Schema`<sup>Optional</sup> <a name="Schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.schema"></a>

```go
Schema *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#schema | DataDatabricksZeroOpsAgent#schema}.

---

##### `Tag`<sup>Optional</sup> <a name="Tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeInclude.property.tag"></a>

```go
Tag DataDatabricksZeroOpsAgentScopeIncludeTag
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#tag | DataDatabricksZeroOpsAgent#tag}.

---

### DataDatabricksZeroOpsAgentScopeIncludeAllAccessible <a name="DataDatabricksZeroOpsAgentScopeIncludeAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible {
	ResourceTypes: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

### DataDatabricksZeroOpsAgentScopeIncludeOwner <a name="DataDatabricksZeroOpsAgentScopeIncludeOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScopeIncludeOwner {
	ResourceTypes: *[]*string,
	ServicePrincipalName: *string,
	UserName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.userName">UserName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.servicePrincipalName"></a>

```go
ServicePrincipalName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner.property.userName"></a>

```go
UserName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScopeIncludeRunAs <a name="DataDatabricksZeroOpsAgentScopeIncludeRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScopeIncludeRunAs {
	ResourceTypes: *[]*string,
	ServicePrincipalName: *string,
	UserName: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name \| DataDatabricksZeroOpsAgent#service_principal_name}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.userName">UserName</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name \| DataDatabricksZeroOpsAgent#user_name}. |

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `ServicePrincipalName`<sup>Optional</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.servicePrincipalName"></a>

```go
ServicePrincipalName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#service_principal_name | DataDatabricksZeroOpsAgent#service_principal_name}.

---

##### `UserName`<sup>Optional</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs.property.userName"></a>

```go
UserName *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#user_name | DataDatabricksZeroOpsAgent#user_name}.

---

### DataDatabricksZeroOpsAgentScopeIncludeTag <a name="DataDatabricksZeroOpsAgentScopeIncludeTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

&datadatabrickszeroopsagent.DataDatabricksZeroOpsAgentScopeIncludeTag {
	Key: *string,
	ResourceTypes: *[]*string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.key">Key</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key \| DataDatabricksZeroOpsAgent#key}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types \| DataDatabricksZeroOpsAgent#resource_types}. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.value">Value</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value \| DataDatabricksZeroOpsAgent#value}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.key"></a>

```go
Key *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#key | DataDatabricksZeroOpsAgent#key}.

---

##### `ResourceTypes`<sup>Optional</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.resourceTypes"></a>

```go
ResourceTypes *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#resource_types | DataDatabricksZeroOpsAgent#resource_types}.

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag.property.value"></a>

```go
Value *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/zero_ops_agent#value | DataDatabricksZeroOpsAgent#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference <a name="DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode">ResetMode</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMode` <a name="ResetMode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.resetMode"></a>

```go
func ResetMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput">ModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode">Mode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance">DataDatabricksZeroOpsAgentAutomaticMaintenance</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ModeInput`<sup>Optional</sup> <a name="ModeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.modeInput"></a>

```go
func ModeInput() *string
```

- *Type:* *string

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.mode"></a>

```go
func Mode() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenanceOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentAutomaticMaintenance
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentAutomaticMaintenance">DataDatabricksZeroOpsAgentAutomaticMaintenance</a>

---


### DataDatabricksZeroOpsAgentProviderConfigOutputReference <a name="DataDatabricksZeroOpsAgentProviderConfigOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentProviderConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentProviderConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId">ResetWorkspaceId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetWorkspaceId` <a name="ResetWorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.resetWorkspaceId"></a>

```go
func ResetWorkspaceId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput">WorkspaceIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceId">WorkspaceId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `WorkspaceIdInput`<sup>Optional</sup> <a name="WorkspaceIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceIdInput"></a>

```go
func WorkspaceIdInput() *string
```

- *Type:* *string

---

##### `WorkspaceId`<sup>Required</sup> <a name="WorkspaceId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.workspaceId"></a>

```go
func WorkspaceId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentProviderConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentRunAsOutputReference <a name="DataDatabricksZeroOpsAgentRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentRunAsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentRunAsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetServicePrincipalName">ResetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetUserName">ResetUserName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetServicePrincipalName"></a>

```go
func ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.resetUserName"></a>

```go
func ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userNameInput">UserNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userName">UserName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs">DataDatabricksZeroOpsAgentRunAs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalNameInput"></a>

```go
func ServicePrincipalNameInput() *string
```

- *Type:* *string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userNameInput"></a>

```go
func UserNameInput() *string
```

- *Type:* *string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.servicePrincipalName"></a>

```go
func ServicePrincipalName() *string
```

- *Type:* *string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.userName"></a>

```go
func UserName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAsOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentRunAs
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentRunAs">DataDatabricksZeroOpsAgentRunAs</a>

---


### DataDatabricksZeroOpsAgentScopeExcludeList <a name="DataDatabricksZeroOpsAgentScopeExcludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeExcludeList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentScopeExcludeList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentScopeExcludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeExcludeOutputReference <a name="DataDatabricksZeroOpsAgentScopeExcludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeExcludeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentScopeExcludeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resetJobId">ResetJobId</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetJobId` <a name="ResetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.resetJobId"></a>

```go
func ResetJobId()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput">JobIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobId">JobId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `JobIdInput`<sup>Optional</sup> <a name="JobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobIdInput"></a>

```go
func JobIdInput() *string
```

- *Type:* *string

---

##### `JobId`<sup>Required</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.jobId"></a>

```go
func JobId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeIncludeList <a name="DataDatabricksZeroOpsAgentScopeIncludeList" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeIncludeList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataDatabricksZeroOpsAgentScopeIncludeList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get"></a>

```go
func Get(index *f64) DataDatabricksZeroOpsAgentScopeIncludeOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeIncludeOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeIncludeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataDatabricksZeroOpsAgentScopeIncludeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible">PutAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner">PutOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs">PutRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag">PutTag</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible">ResetAllAccessible</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetJobId">ResetJobId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetOwner">ResetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetRunAs">ResetRunAs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetSchema">ResetSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetTag">ResetTag</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAllAccessible` <a name="PutAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible"></a>

```go
func PutAllAccessible(value DataDatabricksZeroOpsAgentScopeIncludeAllAccessible)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putAllAccessible.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessible">DataDatabricksZeroOpsAgentScopeIncludeAllAccessible</a>

---

##### `PutOwner` <a name="PutOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner"></a>

```go
func PutOwner(value DataDatabricksZeroOpsAgentScopeIncludeOwner)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putOwner.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwner">DataDatabricksZeroOpsAgentScopeIncludeOwner</a>

---

##### `PutRunAs` <a name="PutRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs"></a>

```go
func PutRunAs(value DataDatabricksZeroOpsAgentScopeIncludeRunAs)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putRunAs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAs">DataDatabricksZeroOpsAgentScopeIncludeRunAs</a>

---

##### `PutTag` <a name="PutTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag"></a>

```go
func PutTag(value DataDatabricksZeroOpsAgentScopeIncludeTag)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.putTag.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTag">DataDatabricksZeroOpsAgentScopeIncludeTag</a>

---

##### `ResetAllAccessible` <a name="ResetAllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetAllAccessible"></a>

```go
func ResetAllAccessible()
```

##### `ResetJobId` <a name="ResetJobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetJobId"></a>

```go
func ResetJobId()
```

##### `ResetOwner` <a name="ResetOwner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetOwner"></a>

```go
func ResetOwner()
```

##### `ResetRunAs` <a name="ResetRunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetRunAs"></a>

```go
func ResetRunAs()
```

##### `ResetSchema` <a name="ResetSchema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetSchema"></a>

```go
func ResetSchema()
```

##### `ResetTag` <a name="ResetTag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.resetTag"></a>

```go
func ResetTag()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessible">AllAccessible</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.owner">Owner</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAs">RunAs</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tag">Tag</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput">AllAccessibleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput">JobIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.ownerInput">OwnerInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAsInput">RunAsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schemaInput">SchemaInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tagInput">TagInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobId">JobId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schema">Schema</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AllAccessible`<sup>Required</sup> <a name="AllAccessible" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessible"></a>

```go
func AllAccessible() DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference">DataDatabricksZeroOpsAgentScopeIncludeAllAccessibleOutputReference</a>

---

##### `Owner`<sup>Required</sup> <a name="Owner" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.owner"></a>

```go
func Owner() DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference">DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference</a>

---

##### `RunAs`<sup>Required</sup> <a name="RunAs" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAs"></a>

```go
func RunAs() DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference">DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference</a>

---

##### `Tag`<sup>Required</sup> <a name="Tag" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tag"></a>

```go
func Tag() DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference">DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference</a>

---

##### `AllAccessibleInput`<sup>Optional</sup> <a name="AllAccessibleInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.allAccessibleInput"></a>

```go
func AllAccessibleInput() interface{}
```

- *Type:* interface{}

---

##### `JobIdInput`<sup>Optional</sup> <a name="JobIdInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobIdInput"></a>

```go
func JobIdInput() *string
```

- *Type:* *string

---

##### `OwnerInput`<sup>Optional</sup> <a name="OwnerInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.ownerInput"></a>

```go
func OwnerInput() interface{}
```

- *Type:* interface{}

---

##### `RunAsInput`<sup>Optional</sup> <a name="RunAsInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.runAsInput"></a>

```go
func RunAsInput() interface{}
```

- *Type:* interface{}

---

##### `SchemaInput`<sup>Optional</sup> <a name="SchemaInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schemaInput"></a>

```go
func SchemaInput() *string
```

- *Type:* *string

---

##### `TagInput`<sup>Optional</sup> <a name="TagInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.tagInput"></a>

```go
func TagInput() interface{}
```

- *Type:* interface{}

---

##### `JobId`<sup>Required</sup> <a name="JobId" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.jobId"></a>

```go
func JobId() *string
```

- *Type:* *string

---

##### `Schema`<sup>Required</sup> <a name="Schema" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.schema"></a>

```go
func Schema() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName">ResetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName">ResetUserName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetServicePrincipalName"></a>

```go
func ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.resetUserName"></a>

```go
func ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput">UserNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName">UserName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalNameInput"></a>

```go
func ServicePrincipalNameInput() *string
```

- *Type:* *string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userNameInput"></a>

```go
func UserNameInput() *string
```

- *Type:* *string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.servicePrincipalName"></a>

```go
func ServicePrincipalName() *string
```

- *Type:* *string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.userName"></a>

```go
func UserName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeOwnerOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName">ResetServicePrincipalName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName">ResetUserName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```

##### `ResetServicePrincipalName` <a name="ResetServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetServicePrincipalName"></a>

```go
func ResetServicePrincipalName()
```

##### `ResetUserName` <a name="ResetUserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.resetUserName"></a>

```go
func ResetUserName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput">ServicePrincipalNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput">UserNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName">ServicePrincipalName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName">UserName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalNameInput`<sup>Optional</sup> <a name="ServicePrincipalNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalNameInput"></a>

```go
func ServicePrincipalNameInput() *string
```

- *Type:* *string

---

##### `UserNameInput`<sup>Optional</sup> <a name="UserNameInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userNameInput"></a>

```go
func UserNameInput() *string
```

- *Type:* *string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `ServicePrincipalName`<sup>Required</sup> <a name="ServicePrincipalName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.servicePrincipalName"></a>

```go
func ServicePrincipalName() *string
```

- *Type:* *string

---

##### `UserName`<sup>Required</sup> <a name="UserName" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.userName"></a>

```go
func UserName() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeRunAsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference <a name="DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeIncludeTagOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes">ResetResourceTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetResourceTypes` <a name="ResetResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetResourceTypes"></a>

```go
func ResetResourceTypes()
```

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput">ResourceTypesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes">ResourceTypes</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `ResourceTypesInput`<sup>Optional</sup> <a name="ResourceTypesInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypesInput"></a>

```go
func ResourceTypesInput() *[]*string
```

- *Type:* *[]*string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `ResourceTypes`<sup>Required</sup> <a name="ResourceTypes" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.resourceTypes"></a>

```go
func ResourceTypes() *[]*string
```

- *Type:* *[]*string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeTagOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### DataDatabricksZeroOpsAgentScopeOutputReference <a name="DataDatabricksZeroOpsAgentScopeOutputReference" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabrickszeroopsagent"

datadatabrickszeroopsagent.NewDataDatabricksZeroOpsAgentScopeOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksZeroOpsAgentScopeOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude">PutExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude">PutInclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetExclude">ResetExclude</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetInclude">ResetInclude</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutExclude` <a name="PutExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude"></a>

```go
func PutExclude(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putExclude.parameter.value"></a>

- *Type:* interface{}

---

##### `PutInclude` <a name="PutInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude"></a>

```go
func PutInclude(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.putInclude.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetExclude` <a name="ResetExclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetExclude"></a>

```go
func ResetExclude()
```

##### `ResetInclude` <a name="ResetInclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.resetInclude"></a>

```go
func ResetInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.exclude">Exclude</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList">DataDatabricksZeroOpsAgentScopeExcludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.include">Include</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList">DataDatabricksZeroOpsAgentScopeIncludeList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.excludeInput">ExcludeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.includeInput">IncludeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope">DataDatabricksZeroOpsAgentScope</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Exclude`<sup>Required</sup> <a name="Exclude" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.exclude"></a>

```go
func Exclude() DataDatabricksZeroOpsAgentScopeExcludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeExcludeList">DataDatabricksZeroOpsAgentScopeExcludeList</a>

---

##### `Include`<sup>Required</sup> <a name="Include" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.include"></a>

```go
func Include() DataDatabricksZeroOpsAgentScopeIncludeList
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeIncludeList">DataDatabricksZeroOpsAgentScopeIncludeList</a>

---

##### `ExcludeInput`<sup>Optional</sup> <a name="ExcludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.excludeInput"></a>

```go
func ExcludeInput() interface{}
```

- *Type:* interface{}

---

##### `IncludeInput`<sup>Optional</sup> <a name="IncludeInput" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.includeInput"></a>

```go
func IncludeInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScopeOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksZeroOpsAgentScope
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksZeroOpsAgent.DataDatabricksZeroOpsAgentScope">DataDatabricksZeroOpsAgentScope</a>

---




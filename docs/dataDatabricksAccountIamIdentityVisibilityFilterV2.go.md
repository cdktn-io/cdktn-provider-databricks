# `dataDatabricksAccountIamIdentityVisibilityFilterV2` Submodule <a name="`dataDatabricksAccountIamIdentityVisibilityFilterV2` Submodule" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatabricksAccountIamIdentityVisibilityFilterV2 <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2 | databricks_account_iam_identity_visibility_filter_v2}.

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.NewDataDatabricksAccountIamIdentityVisibilityFilterV2(scope Construct, id *string, config DataDatabricksAccountIamIdentityVisibilityFilterV2Config) DataDatabricksAccountIamIdentityVisibilityFilterV2
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config">DataDatabricksAccountIamIdentityVisibilityFilterV2Config</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config">DataDatabricksAccountIamIdentityVisibilityFilterV2Config</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataDatabricksAccountIamIdentityVisibilityFilterV2 resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataDatabricksAccountIamIdentityVisibilityFilterV2 to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataDatabricksAccountIamIdentityVisibilityFilterV2 that should be imported.

Refer to the {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataDatabricksAccountIamIdentityVisibilityFilterV2 to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.exact">Exact</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.prefix">Prefix</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.principalType">PrincipalType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.regex">Regex</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Exact`<sup>Required</sup> <a name="Exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.exact"></a>

```go
func Exact() DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference</a>

---

##### `Prefix`<sup>Required</sup> <a name="Prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.prefix"></a>

```go
func Prefix() DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference</a>

---

##### `PrincipalType`<sup>Required</sup> <a name="PrincipalType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.principalType"></a>

```go
func PrincipalType() *string
```

- *Type:* *string

---

##### `Regex`<sup>Required</sup> <a name="Regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.regex"></a>

```go
func Regex() DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference">DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatabricksAccountIamIdentityVisibilityFilterV2Config <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Config" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

&datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#name \| DataDatabricksAccountIamIdentityVisibilityFilterV2#name}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Config.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#name | DataDatabricksAccountIamIdentityVisibilityFilterV2#name}.

---

### DataDatabricksAccountIamIdentityVisibilityFilterV2Exact <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Exact" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

&datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact {
	ExternalId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact.property.externalId">ExternalId</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#external_id \| DataDatabricksAccountIamIdentityVisibilityFilterV2#external_id}. |

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact.property.externalId"></a>

```go
ExternalId *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#external_id | DataDatabricksAccountIamIdentityVisibilityFilterV2#external_id}.

---

### DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

&datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix {
	DisplayNamePrefix: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_prefix \| DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_prefix}. |

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix.property.displayNamePrefix"></a>

```go
DisplayNamePrefix *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_prefix | DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_prefix}.

---

### DataDatabricksAccountIamIdentityVisibilityFilterV2Regex <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2Regex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

&datadatabricksaccountiamidentityvisibilityfilterv2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex {
	DisplayNameRegex: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex">DisplayNameRegex</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_regex \| DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_regex}. |

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex.property.displayNameRegex"></a>

```go
DisplayNameRegex *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/databricks/databricks/1.150.0/docs/data-sources/account_iam_identity_visibility_filter_v2#display_name_regex | DataDatabricksAccountIamIdentityVisibilityFilterV2#display_name_regex}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.NewDataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput">ExternalIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId">ExternalId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact">DataDatabricksAccountIamIdentityVisibilityFilterV2Exact</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExternalIdInput`<sup>Optional</sup> <a name="ExternalIdInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalIdInput"></a>

```go
func ExternalIdInput() *string
```

- *Type:* *string

---

##### `ExternalId`<sup>Required</sup> <a name="ExternalId" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.externalId"></a>

```go
func ExternalId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2ExactOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFilterV2Exact
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Exact">DataDatabricksAccountIamIdentityVisibilityFilterV2Exact</a>

---


### DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.NewDataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput">DisplayNamePrefixInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix">DisplayNamePrefix</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix">DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DisplayNamePrefixInput`<sup>Optional</sup> <a name="DisplayNamePrefixInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefixInput"></a>

```go
func DisplayNamePrefixInput() *string
```

- *Type:* *string

---

##### `DisplayNamePrefix`<sup>Required</sup> <a name="DisplayNamePrefix" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.displayNamePrefix"></a>

```go
func DisplayNamePrefix() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2PrefixOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix">DataDatabricksAccountIamIdentityVisibilityFilterV2Prefix</a>

---


### DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference <a name="DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-databricks-go/databricks/v19/datadatabricksaccountiamidentityvisibilityfilterv2"

datadatabricksaccountiamidentityvisibilityfilterv2.NewDataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput">DisplayNameRegexInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex">DisplayNameRegex</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex">DataDatabricksAccountIamIdentityVisibilityFilterV2Regex</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DisplayNameRegexInput`<sup>Optional</sup> <a name="DisplayNameRegexInput" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegexInput"></a>

```go
func DisplayNameRegexInput() *string
```

- *Type:* *string

---

##### `DisplayNameRegex`<sup>Required</sup> <a name="DisplayNameRegex" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.displayNameRegex"></a>

```go
func DisplayNameRegex() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2RegexOutputReference.property.internalValue"></a>

```go
func InternalValue() DataDatabricksAccountIamIdentityVisibilityFilterV2Regex
```

- *Type:* <a href="#@cdktn/provider-databricks.dataDatabricksAccountIamIdentityVisibilityFilterV2.DataDatabricksAccountIamIdentityVisibilityFilterV2Regex">DataDatabricksAccountIamIdentityVisibilityFilterV2Regex</a>

---



